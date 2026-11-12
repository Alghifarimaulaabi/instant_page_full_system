import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";

// ---------------------------------------------------------------------------
// In-memory stateful Prisma mock modeling PostgreSQL constraints & atomicity
// ---------------------------------------------------------------------------
type UserRow = {
  id: string;
  email: string;
  name: string | null;
  passwordHash: string | null;
  role: string;
};

type TokenRow = {
  identifier: string;
  token: string;
  expires: Date;
  attempts: number;
  createdAt: Date;
};

type RateLimitRow = {
  key: string;
  count: number;
  windowStart: Date;
  lastHitAt: Date;
  expiresAt: Date;
};

const {
  db,
  mockPrisma,
  mockSendMail,
  mockTransportClose,
  mockCreateTransport,
  mockRequireAdmin,
} = vi.hoisted(() => {
  const state = {
    users: new Map<string, UserRow>(),
    tokens: [] as TokenRow[],
    rateLimits: new Map<string, RateLimitRow>(),
    activityLogs: [] as Array<{ userId: string; activity: string; details: unknown }>,
    forcedP2002Failures: 0,
  };

  const client = {
    user: {
      findUnique: vi.fn(async ({ where }: { where: { id?: string; email?: string } }) => {
        if (where.email) {
          return state.users.get(where.email) ?? null;
        }
        if (where.id) {
          for (const u of state.users.values()) {
            if (u.id === where.id) return u;
          }
        }
        return null;
      }),
      findFirst: vi.fn(
        async ({
          where,
        }: {
          where: { email?: { equals: string; mode?: string } };
        }) => {
          const target = where.email?.equals?.toLowerCase();
          if (!target) return null;
          for (const u of state.users.values()) {
            if (u.email.toLowerCase() === target) return u;
          }
          return null;
        }
      ),
      update: vi.fn(
        async ({
          where,
          data,
        }: {
          where: { id: string };
          data: { passwordHash?: string };
        }) => {
          for (const [k, u] of state.users.entries()) {
            if (u.id === where.id) {
              const updated = { ...u, ...data };
              state.users.set(k, updated);
              return updated;
            }
          }
          throw Object.assign(new Error("Record not found"), { code: "P2025" });
        }
      ),
    },
    verificationToken: {
      findFirst: vi.fn(
        async ({
          where,
          orderBy,
        }: {
          where: { identifier?: string };
          orderBy?: { createdAt?: "asc" | "desc" };
        }) => {
          let matches = state.tokens.filter((t) =>
            where.identifier ? t.identifier === where.identifier : true
          );
          if (orderBy?.createdAt === "desc") {
            matches = [...matches].sort(
              (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
            );
          }
          return matches[0] ?? null;
        }
      ),
      findMany: vi.fn(
        async ({
          where,
        }: {
          where: { identifier?: string | { in: string[] } };
        }) => {
          return state.tokens.filter((t) => {
            if (!where.identifier) return true;
            if (typeof where.identifier === "string") {
              return t.identifier === where.identifier;
            }
            return where.identifier.in.includes(t.identifier);
          });
        }
      ),
      create: vi.fn(
        async ({
          data,
        }: {
          data: {
            identifier: string;
            token: string;
            expires: Date;
            attempts?: number;
            createdAt?: Date;
          };
        }) => {
          if (state.tokens.some((t) => t.token === data.token)) {
            throw Object.assign(new Error("Unique constraint failed on token"), {
              code: "P2002",
            });
          }
          const created: TokenRow = {
            identifier: data.identifier,
            token: data.token,
            expires: data.expires,
            attempts: data.attempts ?? 0,
            createdAt: data.createdAt ?? new Date(),
          };
          state.tokens.push(created);
          return created;
        }
      ),
      createMany: vi.fn(
        async ({
          data,
        }: {
          data: Array<{
            identifier: string;
            token: string;
            expires: Date;
            attempts?: number;
            createdAt?: Date;
          }>;
        }) => {
          if (state.forcedP2002Failures > 0) {
            state.forcedP2002Failures--;
            throw Object.assign(new Error("Unique constraint failed on token"), {
              code: "P2002",
            });
          }

          for (const item of data) {
            if (state.tokens.some((t) => t.token === item.token)) {
              throw Object.assign(new Error("Unique constraint failed on token"), {
                code: "P2002",
              });
            }
          }

          for (const item of data) {
            state.tokens.push({
              identifier: item.identifier,
              token: item.token,
              expires: item.expires,
              attempts: item.attempts ?? 0,
              createdAt: item.createdAt ?? new Date(),
            });
          }
          return { count: data.length };
        }
      ),
      update: vi.fn(
        async ({
          where,
          data,
        }: {
          where: { identifier_token: { identifier: string; token: string } };
          data: { attempts?: { increment?: number } };
        }) => {
          const target = state.tokens.find(
            (t) =>
              t.identifier === where.identifier_token.identifier &&
              t.token === where.identifier_token.token
          );
          if (!target) {
            throw Object.assign(new Error("Record not found"), { code: "P2025" });
          }
          if (data.attempts?.increment) {
            target.attempts += data.attempts.increment;
          }
          return { ...target };
        }
      ),
      deleteMany: vi.fn(
        async ({
          where,
        }: {
          where: {
            identifier?: string | { in: string[] };
            token?: string;
            expires?: { gt?: Date; lte?: Date };
            attempts?: { lt?: number };
          };
        }) => {
          const before = state.tokens.length;
          state.tokens = state.tokens.filter((t) => {
            let match = true;
            if (where.identifier) {
              if (typeof where.identifier === "string") {
                match = match && t.identifier === where.identifier;
              } else {
                match = match && where.identifier.in.includes(t.identifier);
              }
            }
            if (where.token !== undefined) {
              match = match && t.token === where.token;
            }
            if (where.expires?.gt) {
              match = match && t.expires > where.expires.gt;
            }
            if (where.expires?.lte) {
              match = match && t.expires <= where.expires.lte;
            }
            if (where.attempts?.lt !== undefined) {
              match = match && t.attempts < where.attempts.lt;
            }
            return !match;
          });
          return { count: before - state.tokens.length };
        }
      ),
    },
    authRateLimit: {
      findUnique: vi.fn(async ({ where }: { where: { key: string } }) => {
        return state.rateLimits.get(where.key) ?? null;
      }),
    },
    activityLog: {
      create: vi.fn(
        async ({
          data,
        }: {
          data: { userId: string; activity: string; details?: unknown };
        }) => {
          state.activityLogs.push({
            userId: data.userId,
            activity: data.activity,
            details: data.details ?? null,
          });
          return data;
        }
      ),
    },
    $executeRaw: vi.fn(async (strings: TemplateStringsArray, ...values: unknown[]) => {
      const sql = strings.join(" ");
      if (sql.includes('INSERT INTO "AuthRateLimit"')) {
        const [key, windowStart, lastHitAt, expiresAt] = values as [
          string,
          Date,
          Date,
          Date,
        ];
        if (!state.rateLimits.has(key)) {
          state.rateLimits.set(key, {
            key,
            count: 0,
            windowStart,
            lastHitAt,
            expiresAt,
          });
        }
        return 1;
      }
      return 0;
    }),
    $queryRaw: vi.fn(async (strings: TemplateStringsArray, ...values: unknown[]) => {
      const sql = strings.join(" ");
      if (sql.includes("SELECT 1")) {
        return [{ "?column?": 1 }];
      }
      if (sql.includes('UPDATE "AuthRateLimit"')) {
        const hasCooldown = sql.includes('"lastHitAt" <=');
        const currentNow = values[0] as Date;
        const newExpires = values[5] as Date;
        const key = values[6] as string;
        const limit = values[8] as number;
        const cooldownCutoff = hasCooldown ? (values[9] as Date) : null;

        const row = state.rateLimits.get(key);
        if (!row) return [];

        const isExpired = row.expiresAt <= currentNow;
        const withinCooldown =
          hasCooldown && cooldownCutoff !== null && row.lastHitAt > cooldownCutoff;
        const withinLimit = row.count < limit;

        if (!isExpired && (!withinLimit || withinCooldown)) {
          return [];
        }

        const updated: RateLimitRow = {
          key,
          count: isExpired ? 1 : row.count + 1,
          windowStart: isExpired ? currentNow : row.windowStart,
          lastHitAt: currentNow,
          expiresAt: isExpired ? newExpires : row.expiresAt,
        };
        state.rateLimits.set(key, updated);
        return [
          {
            count: updated.count,
            windowStart: updated.windowStart,
            lastHitAt: updated.lastHitAt,
            expiresAt: updated.expiresAt,
          },
        ];
      }
      return [];
    }),
    $transaction: vi.fn(async <T>(fn: (tx: typeof client) => Promise<T>) => {
      const tokenSnapshot = state.tokens.map((t) => ({ ...t }));
      try {
        return await fn(client);
      } catch (err) {
        state.tokens = tokenSnapshot;
        throw err;
      }
    }),
  };

  const sendMail = vi.fn();
  const close = vi.fn();
  const createTransport = vi.fn(() => ({ sendMail, close }));
  const requireAdmin = vi.fn();

  return {
    db: state,
    mockPrisma: client,
    mockSendMail: sendMail,
    mockTransportClose: close,
    mockCreateTransport: createTransport,
    mockRequireAdmin: requireAdmin,
  };
});

vi.mock("nodemailer", () => ({
  default: {
    createTransport: mockCreateTransport,
  },
}));

vi.mock("@/lib/auth/require-admin", () => ({
  requireAdmin: mockRequireAdmin,
}));

vi.mock("@/lib/prisma", () => ({
  prisma: mockPrisma,
  default: mockPrisma,
}));

import {
  isSmtpConfigured,
  resolveBaseUrl,
  sendEmail,
  sendPasswordResetEmail,
} from "@/lib/email";
import { sendLeadNotificationEmail } from "@/lib/mail";
import { sendOtpEmail } from "@/lib/mailer";
import {
  checkPersistentRateLimit,
  hashRateLimitIdentifier,
} from "@/lib/rate-limit";
import {
  generateNumericOtp,
  issuePasswordResetTokens,
} from "@/lib/auth/password-reset";
import { POST as forgotPasswordHandler } from "@/app/api/auth/forgot-password/route";
import { POST as forgotHandler } from "@/app/api/auth/forgot/route";
import { POST as sendVerificationHandler } from "@/app/api/auth/send-verification/route";
import { POST as verifyOtpHandler } from "@/app/api/auth/verify-otp/route";
import { POST as resetPasswordHandler } from "@/app/api/auth/reset-password/route";
import { GET as adminSettingsHandler } from "@/app/api/admin/settings/route";

describe("Forgot Password Security, Vercel SMTP, Rate Limit & Concurrency", () => {
  const userEmail = "user@example.com";

  beforeEach(async () => {
    db.users.clear();
    db.tokens = [];
    db.rateLimits.clear();
    db.activityLogs = [];
    db.forcedP2002Failures = 0;

    vi.clearAllMocks();
    mockSendMail.mockResolvedValue({ messageId: "msg-123" });
    mockRequireAdmin.mockResolvedValue({
      authorized: true,
      user: { id: "admin-1", role: "superadmin" },
    });

    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("AUTH_SECRET", "unit-test-secret-key-32-chars-minimum");
    vi.stubEnv("SMTP_HOST", "");
    vi.stubEnv("SMTP_PORT", "");
    vi.stubEnv("SMTP_SECURE", "");
    vi.stubEnv("SMTP_USER", "");
    vi.stubEnv("SMTP_PASS", "");
    vi.stubEnv("SMTP_FROM", "");
    vi.stubEnv("AUTH_URL", "");
    vi.stubEnv("NEXTAUTH_URL", "");
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");

    const initialHash = await bcrypt.hash("oldpassword123", 4);
    db.users.set(userEmail, {
      id: "user-uuid-1",
      email: userEmail,
      name: "Test User",
      passwordHash: initialHash,
      role: "user",
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("1. Nodemailer & resolveBaseUrl Vercel Fallbacks", () => {
    it("isSmtpConfigured requires SMTP_HOST, SMTP_USER, and SMTP_PASS", () => {
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "   ");
      vi.stubEnv("SMTP_PASS", "apppass");
      expect(isSmtpConfigured()).toBe(false);

      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      expect(isSmtpConfigured()).toBe(true);
    });

    it("createTransport defaults to Gmail port 465 with TLS and Serverless timeouts", async () => {
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");

      const ok = await sendEmail({
        to: "recipient@example.com",
        subject: "Test",
        html: "<p>Hello</p>",
      });

      expect(ok).toBe(true);
      expect(mockCreateTransport).toHaveBeenCalledWith(
        expect.objectContaining({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: { user: "sender@gmail.com", pass: "app-password-secret" },
          connectionTimeout: 8000,
          greetingTimeout: 8000,
          socketTimeout: 12000,
          tls: { minVersion: "TLSv1.2" },
        })
      );
      expect(mockSendMail).toHaveBeenCalledTimes(1);
      expect(mockTransportClose).toHaveBeenCalledTimes(1);
    });

    it("sendEmail awaits sendMail and returns false if SMTP send fails", async () => {
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");
      mockSendMail.mockRejectedValueOnce(new Error("Invalid login"));

      const consoleErrSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const ok = await sendPasswordResetEmail(userEmail, "tok-1", "123456");
      consoleErrSpy.mockRestore();

      expect(ok).toBe(false);
      expect(mockTransportClose).toHaveBeenCalledTimes(1);
    });

    it("resolveBaseUrl falls back cleanly across AUTH_URL, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL, and localhost", () => {
      expect(resolveBaseUrl("https://override.example.com/")).toBe(
        "https://override.example.com"
      );

      vi.stubEnv("AUTH_URL", "https://auth.instan.page/");
      vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "prod.vercel.app");
      vi.stubEnv("VERCEL_URL", "preview-123.vercel.app");
      expect(resolveBaseUrl()).toBe("https://auth.instan.page");

      // Ignore localhost AUTH_URL when deployed on Vercel
      vi.stubEnv("VERCEL", "1");
      vi.stubEnv("AUTH_URL", "http://localhost:3000");
      expect(resolveBaseUrl()).toBe("https://prod.vercel.app");

      // Preview deployment prefers VERCEL_URL
      vi.stubEnv("VERCEL_ENV", "preview");
      expect(resolveBaseUrl()).toBe("https://preview-123.vercel.app");

      // Only VERCEL_URL set in production
      vi.stubEnv("VERCEL_ENV", "production");
      vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
      expect(resolveBaseUrl()).toBe("https://preview-123.vercel.app");

      // Fallback to localhost when nothing set
      vi.stubEnv("VERCEL", "");
      vi.stubEnv("AUTH_URL", "");
      vi.stubEnv("VERCEL_URL", "");
      expect(resolveBaseUrl()).toBe("http://localhost:3000");
    });

    it("unified mailers (lib/mail.ts & lib/mailer.ts) route through lib/email.ts", async () => {
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");

      const leadSent = await sendLeadNotificationEmail("owner@example.com", "Klinik", {
        name: "Budi",
        phone: "081234567890",
        message: "Halo",
      });
      const otpSent = await sendOtpEmail("user@example.com", "654321");

      expect(leadSent).toBe(true);
      expect(otpSent).toBe(true);
      expect(mockSendMail).toHaveBeenCalledTimes(2);
    });

    it("production forgot-password prevents Host Header Injection and returns 503 if SMTP unconfigured", async () => {
      vi.stubEnv("NODE_ENV", "production");

      const unconfiguredReq = new NextRequest("https://instan.vercel.app/api/auth/forgot-password", {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.10" },
        body: JSON.stringify({ email: userEmail }),
      });
      const res503 = await forgotPasswordHandler(unconfiguredReq);
      expect(res503.status).toBe(503);

      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");
      vi.stubEnv("VERCEL", "1");
      vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "instanpage-prod.vercel.app");

      const spoofedReq = new NextRequest("https://instanpage-prod.vercel.app/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "x-forwarded-for": "203.0.113.11",
          "x-forwarded-host": "evil-phishing.example.com",
          "x-forwarded-proto": "https",
        },
        body: JSON.stringify({ email: userEmail }),
      });

      const res200 = await forgotPasswordHandler(spoofedReq);
      expect(res200.status).toBe(200);
      const json = await res200.json();
      expect(json.data.deliveryMode).toBe("smtp");
      expect(json.data.devOtp).toBeUndefined();

      const sentPayload = mockSendMail.mock.calls[0][0];
      expect(sentPayload.html).toContain("https://instanpage-prod.vercel.app/reset-password");
      expect(sentPayload.html).not.toContain("evil-phishing.example.com");
    });

    it("cleans up created tokens and returns 500 if SMTP sendMail fails in SMTP mode", async () => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");
      vi.stubEnv("AUTH_URL", "https://instanpage.vercel.app");
      mockSendMail.mockRejectedValueOnce(new Error("SMTP connection timeout"));

      const consoleErrSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const req = new NextRequest("https://instanpage.vercel.app/api/auth/forgot-password", {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.12" },
        body: JSON.stringify({ email: userEmail }),
      });
      const res = await forgotPasswordHandler(req);
      consoleErrSpy.mockRestore();

      expect(res.status).toBe(500);
      expect(db.tokens).toHaveLength(0);
    });
  });

  describe("2. Persistent Rate Limiting (Cooldown, Hourly Caps & Concurrency)", () => {
    it("hashes identifiers so plaintext email and IP are never stored in AuthRateLimit", async () => {
      const hashed = hashRateLimitIdentifier(userEmail);
      expect(hashed).toMatch(/^[a-f0-9]{64}$/);
      expect(hashed).not.toContain("user@example.com");

      await checkPersistentRateLimit({
        scope: "forgot-password:email",
        identifier: userEmail,
        limit: 5,
        windowMs: 3600_000,
        cooldownMs: 60_000,
      });

      const keys = Array.from(db.rateLimits.keys());
      expect(keys).toHaveLength(1);
      expect(keys[0]).not.toContain(userEmail);
    });

    it("enforces 60-second cooldown and max 5 requests/hour per email", async () => {
      const t0 = new Date("2026-11-12T10:00:00.000Z");

      // 1st hit allowed
      const r1 = await checkPersistentRateLimit({
        scope: "forgot-password:email",
        identifier: userEmail,
        limit: 5,
        windowMs: 3600_000,
        cooldownMs: 60_000,
        now: t0,
      });
      expect(r1.success).toBe(true);

      // 2nd hit 30s later -> blocked by cooldown
      const r2 = await checkPersistentRateLimit({
        scope: "forgot-password:email",
        identifier: userEmail,
        limit: 5,
        windowMs: 3600_000,
        cooldownMs: 60_000,
        now: new Date(t0.getTime() + 30_000),
      });
      expect(r2.success).toBe(false);
      expect(r2.reason).toBe("COOLDOWN");
      expect(r2.retryAfterSeconds).toBe(30);
      expect(r2.headers.get("Retry-After")).toBe("30");

      // 4 more hits spaced 61s apart -> total 5 allowed
      for (let i = 1; i <= 4; i++) {
        const hit = await checkPersistentRateLimit({
          scope: "forgot-password:email",
          identifier: userEmail,
          limit: 5,
          windowMs: 3600_000,
          cooldownMs: 60_000,
          now: new Date(t0.getTime() + i * 61_000),
        });
        expect(hit.success).toBe(true);
      }

      // 6th hit inside the same 1-hour window -> blocked by LIMIT_EXCEEDED
      const r6 = await checkPersistentRateLimit({
        scope: "forgot-password:email",
        identifier: userEmail,
        limit: 5,
        windowMs: 3600_000,
        cooldownMs: 60_000,
        now: new Date(t0.getTime() + 5 * 61_000),
      });
      expect(r6.success).toBe(false);
      expect(r6.reason).toBe("LIMIT_EXCEEDED");

      // After 1-hour window expires -> counter resets and succeeds
      const afterHour = await checkPersistentRateLimit({
        scope: "forgot-password:email",
        identifier: userEmail,
        limit: 5,
        windowMs: 3600_000,
        cooldownMs: 60_000,
        now: new Date(t0.getTime() + 3600_001),
      });
      expect(afterHour.success).toBe(true);
    });

    it("enforces max 5 requests/hour per IP across different emails on /api/auth/forgot-password", async () => {
      const sharedIp = "203.0.113.55";
      for (let i = 0; i < 5; i++) {
        const req = new NextRequest("http://localhost:3000/api/auth/forgot-password", {
          method: "POST",
          headers: { "x-forwarded-for": sharedIp },
          body: JSON.stringify({ email: `someone-${i}@example.com` }),
        });
        const res = await forgotPasswordHandler(req);
        expect(res.status).toBe(200);
      }

      const sixthReq = new NextRequest("http://localhost:3000/api/auth/forgot-password", {
        method: "POST",
        headers: { "x-forwarded-for": sharedIp },
        body: JSON.stringify({ email: userEmail }),
      });
      const res6 = await forgotPasswordHandler(sixthReq);
      expect(res6.status).toBe(429);
      const json = await res6.json();
      expect(json.error.code).toBe("RATE_LIMIT_EXCEEDED");
    });

    it("enforces 60-second cooldown across /api/auth/forgot-password and /api/auth/forgot for same email", async () => {
      const req1 = new NextRequest("http://localhost:3000/api/auth/forgot-password", {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.60" },
        body: JSON.stringify({ email: userEmail }),
      });
      expect((await forgotPasswordHandler(req1)).status).toBe(200);

      const req2 = new NextRequest("http://localhost:3000/api/auth/forgot-password", {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.61" },
        body: JSON.stringify({ email: userEmail }),
      });
      const res2 = await forgotPasswordHandler(req2);
      expect(res2.status).toBe(429);
      const json2 = await res2.json();
      expect(json2.error.code).toBe("OTP_COOLDOWN");
      expect(res2.headers.get("Retry-After")).toBeTruthy();

      const reqForgot = new NextRequest("http://localhost:3000/api/auth/forgot", {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.62" },
        body: JSON.stringify({ email: userEmail }),
      });
      const resForgot = await forgotHandler(reqForgot);
      expect(resForgot.status).toBe(429);
    });

    it("send-verification uses trusted baseUrl fallback in production", async () => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "sender@gmail.com");
      vi.stubEnv("SMTP_PASS", "app-password-secret");
      vi.stubEnv("VERCEL", "1");
      vi.stubEnv("VERCEL_URL", "verify-preview.vercel.app");

      const req = new NextRequest("https://verify-preview.vercel.app/api/auth/send-verification", {
        method: "POST",
        headers: { "x-forwarded-host": "evil.example.com" },
        body: JSON.stringify({ email: userEmail }),
      });
      const res = await sendVerificationHandler(req);
      expect(res.status).toBe(200);
      expect(mockSendMail).toHaveBeenCalledTimes(1);
      expect(mockSendMail.mock.calls[0][0].html).toContain(
        "https://verify-preview.vercel.app/verify-email"
      );
      expect(mockSendMail.mock.calls[0][0].html).not.toContain("evil.example.com");
    });

    it("handles concurrent rate limit requests at identical timestamp atomically", async () => {
      const sameMoment = new Date("2026-11-12T10:15:00.000Z");

      // Cooldown race: 10 parallel requests at exact same millisecond -> only 1 succeeds
      const cooldownResults = await Promise.all(
        Array.from({ length: 10 }, () =>
          checkPersistentRateLimit({
            scope: "forgot-password:email",
            identifier: "race-cooldown@example.com",
            limit: 5,
            windowMs: 3600_000,
            cooldownMs: 60_000,
            now: sameMoment,
          })
        )
      );
      expect(cooldownResults.filter((r) => r.success)).toHaveLength(1);
      expect(cooldownResults.filter((r) => !r.success)).toHaveLength(9);

      // Hourly cap race (cooldown=0): 10 parallel requests -> exactly 5 succeed
      const ipResults = await Promise.all(
        Array.from({ length: 10 }, () =>
          checkPersistentRateLimit({
            scope: "forgot-password:ip",
            identifier: "198.51.100.77",
            limit: 5,
            windowMs: 3600_000,
            cooldownMs: 0,
            now: sameMoment,
          })
        )
      );
      expect(ipResults.filter((r) => r.success)).toHaveLength(5);
      expect(ipResults.filter((r) => !r.success)).toHaveLength(5);
    });
  });

  describe("3. OTP Generation & Prisma P2002 Collision Handling", () => {
    it("generates 6-digit numeric OTPs and retries on Prisma P2002 collision", async () => {
      for (let i = 0; i < 20; i++) {
        expect(generateNumericOtp()).toMatch(/^\d{6}$/);
      }

      db.forcedP2002Failures = 2; // Fail first 2 attempts, succeed on 3rd
      const issued = await issuePasswordResetTokens(userEmail, {
        includeLinkToken: true,
      });

      expect(issued.otp).toMatch(/^\d{6}$/);
      expect(issued.token).toMatch(/^[a-f0-9]{64}$/);
      expect(mockPrisma.verificationToken.createMany).toHaveBeenCalledTimes(3);
      expect(db.tokens).toHaveLength(2);
    });

    it("throws cleanly if P2002 persists past max retry attempts", async () => {
      db.forcedP2002Failures = 10;
      await expect(issuePasswordResetTokens(userEmail)).rejects.toThrow();
      expect(db.tokens).toHaveLength(0);
    });
  });

  describe("4. OTP Expiration, Brute-Force Protection & Reset Race Condition", () => {
    it("rejects and deletes expired OTP on verify-otp and reset-password", async () => {
      const pastDate = new Date(Date.now() - 60_000);
      db.tokens.push({
        identifier: userEmail,
        token: "123456",
        expires: pastDate,
        attempts: 0,
        createdAt: new Date(Date.now() - 20 * 60_000),
      });

      const verifyRes = await verifyOtpHandler(
        new NextRequest("http://localhost/api/auth/verify-otp", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.80" },
          body: JSON.stringify({ email: userEmail, otp: "123456" }),
        })
      );
      expect(verifyRes.status).toBe(400);
      const verifyJson = await verifyRes.json();
      expect(verifyJson.error.code).toBe("OTP_EXPIRED");
      expect(db.tokens).toHaveLength(0);

      // Re-insert expired token and test reset-password
      db.tokens.push({
        identifier: userEmail,
        token: "654321",
        expires: pastDate,
        attempts: 0,
        createdAt: new Date(Date.now() - 20 * 60_000),
      });

      const resetRes = await resetPasswordHandler(
        new NextRequest("http://localhost/api/auth/reset-password", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.80" },
          body: JSON.stringify({
            email: userEmail,
            otp: "654321",
            password: "newpassword123",
          }),
        })
      );
      expect(resetRes.status).toBe(400);
      const resetJson = await resetRes.json();
      expect(resetJson.error.code).toBe("TOKEN_EXPIRED");
      expect(db.tokens).toHaveLength(0);
    });

    it("invalidates OTP permanently after 5 wrong attempts via verify-otp or reset-password", async () => {
      const { otp } = await issuePasswordResetTokens(userEmail);

      // 4 wrong attempts -> 400
      for (let i = 1; i <= 4; i++) {
        const res = await verifyOtpHandler(
          new NextRequest("http://localhost/api/auth/verify-otp", {
            method: "POST",
            headers: { "x-forwarded-for": "203.0.113.90" },
            body: JSON.stringify({ email: userEmail, otp: "000000" }),
          })
        );
        expect(res.status).toBe(400);
      }

      // 5th wrong attempt -> 429 & token deleted
      const res5 = await verifyOtpHandler(
        new NextRequest("http://localhost/api/auth/verify-otp", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.90" },
          body: JSON.stringify({ email: userEmail, otp: "000000" }),
        })
      );
      expect(res5.status).toBe(429);
      const json5 = await res5.json();
      expect(json5.error.code).toBe("OTP_MAX_ATTEMPTS");

      // Subsequent attempt even with the REAL OTP -> fails (token no longer exists)
      const replayWithRealOtp = await verifyOtpHandler(
        new NextRequest("http://localhost/api/auth/verify-otp", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.90" },
          body: JSON.stringify({ email: userEmail, otp }),
        })
      );
      expect(replayWithRealOtp.status).toBe(400);

      // Also verify direct brute-force against /api/auth/reset-password
      const issued2 = await issuePasswordResetTokens(userEmail);
      for (let i = 1; i <= 4; i++) {
        const res = await resetPasswordHandler(
          new NextRequest("http://localhost/api/auth/reset-password", {
            method: "POST",
            headers: { "x-forwarded-for": "203.0.113.91" },
            body: JSON.stringify({
              email: userEmail,
              otp: "999999",
              password: "hackedpassword123",
            }),
          })
        );
        expect(res.status).toBe(400);
      }
      const resReset5 = await resetPasswordHandler(
        new NextRequest("http://localhost/api/auth/reset-password", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.91" },
          body: JSON.stringify({
            email: userEmail,
            otp: "999999",
            password: "hackedpassword123",
          }),
        })
      );
      expect(resReset5.status).toBe(429);

      const finalTryValid = await resetPasswordHandler(
        new NextRequest("http://localhost/api/auth/reset-password", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.91" },
          body: JSON.stringify({
            email: userEmail,
            otp: issued2.otp,
            password: "legitpassword123",
          }),
        })
      );
      expect(finalTryValid.status).toBe(400);
    });

    it("allows OTP/token to be used only once even under concurrent reset-password requests", async () => {
      const { otp, token } = await issuePasswordResetTokens(userEmail);

      // Fire two concurrent reset requests with the SAME OTP
      const [resA, resB] = await Promise.all([
        resetPasswordHandler(
          new NextRequest("http://localhost/api/auth/reset-password", {
            method: "POST",
            headers: { "x-forwarded-for": "203.0.113.100" },
            body: JSON.stringify({
              email: userEmail,
              otp,
              password: "firstwinnerpassword",
            }),
          })
        ),
        resetPasswordHandler(
          new NextRequest("http://localhost/api/auth/reset-password", {
            method: "POST",
            headers: { "x-forwarded-for": "203.0.113.101" },
            body: JSON.stringify({
              email: userEmail,
              otp,
              password: "secondloserpassword",
            }),
          })
        ),
      ]);

      const statuses = [resA.status, resB.status].sort();
      expect(statuses).toEqual([200, 400]);

      // Sibling reset-link token must also be invalidated
      const replayLink = await resetPasswordHandler(
        new NextRequest("http://localhost/api/auth/reset-password", {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.102" },
          body: JSON.stringify({
            email: userEmail,
            token: token!,
            password: "thirdpassword",
          }),
        })
      );
      expect(replayLink.status).toBe(400);
      expect(db.tokens).toHaveLength(0);
      expect(db.activityLogs.filter((l) => l.activity === "PASSWORD_RESET")).toHaveLength(1);
    });
  });

  describe("5. Admin Mailer Health Check", () => {
    it("reports not_configured when SMTP_HOST is set without credentials, and never exposes SMTP secrets", async () => {
      vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
      vi.stubEnv("SMTP_USER", "");
      vi.stubEnv("SMTP_PASS", "");

      const res1 = await adminSettingsHandler();
      expect(res1.status).toBe(200);
      const body1 = await res1.json();
      expect(body1.data.health.mailer).toBe("not_configured");

      vi.stubEnv("SMTP_USER", "secret-mailer@gmail.com");
      vi.stubEnv("SMTP_PASS", "super-secret-app-password");
      vi.stubEnv("SMTP_FROM", "InstanPage <secret-mailer@gmail.com>");

      const res2 = await adminSettingsHandler();
      expect(res2.status).toBe(200);
      const body2 = await res2.json();
      expect(body2.data.health.mailer).toBe("operational");

      const serialized = JSON.stringify(body2);
      expect(serialized).not.toContain("smtp.gmail.com");
      expect(serialized).not.toContain("secret-mailer@gmail.com");
      expect(serialized).not.toContain("super-secret-app-password");
    });
  });
});
