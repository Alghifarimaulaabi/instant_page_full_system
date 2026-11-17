import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

type UserRow = {
  id: string;
  email: string;
  name: string | null;
  passwordHash: string | null;
  role: string;
};

type RateLimitRow = {
  key: string;
  count: number;
  windowStart: Date;
  lastHitAt: Date;
  expiresAt: Date;
};

const { db, mockPrisma, mockHandlersPost, mockHandlersGet } = vi.hoisted(() => {
  const state = {
    users: new Map<string, UserRow>(),
    rateLimits: new Map<string, RateLimitRow>(),
  };

  const client = {
    user: {
      findUnique: vi.fn(async ({ where }: { where: { email?: string; id?: string } }) => {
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
    },
    authRateLimit: {
      findUnique: vi.fn(async ({ where }: { where: { key: string } }) => {
        const row = state.rateLimits.get(where.key);
        return row ? { ...row } : null;
      }),
      deleteMany: vi.fn(async ({ where }: { where: { key?: string } }) => {
        if (where.key && state.rateLimits.has(where.key)) {
          state.rateLimits.delete(where.key);
          return { count: 1 };
        }
        return { count: 0 };
      }),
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
      if (sql.includes('UPDATE "AuthRateLimit"')) {
        const currentNow = values[0] as Date;
        const maxAttempts = values[1] as number;
        const attemptWindowExpires = values[6] as Date;
        const blockExpires = values[9] as Date;
        const key = values[10] as string;

        const existing = state.rateLimits.get(key);
        if (!existing) return [];

        const isExpired = existing.expiresAt.getTime() <= currentNow.getTime();
        const prevCount = existing.count;

        if (isExpired) {
          existing.count = 1;
          existing.windowStart = currentNow;
          existing.expiresAt = attemptWindowExpires;
        } else if (prevCount < maxAttempts) {
          existing.count = prevCount + 1;
          if (existing.count >= maxAttempts) {
            existing.expiresAt = blockExpires;
          }
        }
        existing.lastHitAt = currentNow;

        state.rateLimits.set(key, existing);
        return [{ ...existing }];
      }
      return [];
    }),
  };

  return {
    db: state,
    mockPrisma: client,
    mockHandlersPost: vi.fn(),
    mockHandlersGet: vi.fn(),
  };
});

vi.mock("@/lib/prisma", () => ({
  prisma: mockPrisma,
  default: mockPrisma,
}));

vi.mock("@/lib/auth/adapter", () => ({
  createSanitizedPrismaAdapter: vi.fn(() => ({})),
}));

vi.mock("next-auth", () => {
  class CredentialsSignin extends Error {
    code = "credentials";
    static type = "CredentialsSignin";
    static kind = "signIn";
  }

  return {
    default: vi.fn(() => ({
      handlers: {
        GET: mockHandlersGet,
        POST: mockHandlersPost,
      },
      auth: vi.fn(),
      signIn: vi.fn(),
      signOut: vi.fn(),
    })),
    CredentialsSignin,
  };
});

vi.mock("next-auth/providers/credentials", () => ({
  default: vi.fn((config) => config),
}));

vi.mock("next-auth/providers/google", () => ({
  default: vi.fn((config) => config),
}));

import {
  checkLoginRateLimitStatus,
  clearLoginAttempts,
  recordFailedLoginAttempt,
} from "@/lib/auth/login-rate-limit";
import {
  formatLoginRateLimitCode,
  LOGIN_BLOCK_DURATION_MS,
  LOGIN_MAX_FAILED_ATTEMPTS,
  parseLoginRateLimitCode,
} from "@/lib/auth/login-rate-limit-shared";
import { authorizeCredentials, LoginRateLimitError } from "@/auth";
import { POST as nextAuthPost } from "@/app/api/auth/[...nextauth]/route";
import { GET as loginStatusGet } from "@/app/api/auth/login-status/route";

describe("Login Rate Limiting & 2-Minute IP Brute-Force Block", () => {
  const userEmail = "user@example.com";
  const validPassword = "SecurePassword123!";
  const attackerIp = "203.0.113.50";
  const otherIp = "198.51.100.88";

  beforeEach(async () => {
    db.users.clear();
    db.rateLimits.clear();
    vi.clearAllMocks();

    vi.stubEnv("AUTH_SECRET", "unit-test-secret-key-32-chars-minimum");

    const passwordHash = await bcrypt.hash(validPassword, 4);
    db.users.set(userEmail, {
      id: "user-1",
      email: userEmail,
      name: "Test User",
      passwordHash,
      role: "user",
    });
  });

  describe("1. Shared rate-limit code helpers", () => {
    it("formats and parses rate_limited_<seconds> codes safely", () => {
      expect(formatLoginRateLimitCode(120)).toBe("rate_limited_120");
      expect(formatLoginRateLimitCode(0)).toBe("rate_limited_1");
      expect(parseLoginRateLimitCode("rate_limited_120")).toBe(120);
      expect(parseLoginRateLimitCode("rate_limited_45")).toBe(45);
      expect(parseLoginRateLimitCode("rate_limited_invalid")).toBe(120);
      expect(parseLoginRateLimitCode("credentials")).toBeNull();
      expect(parseLoginRateLimitCode(null)).toBeNull();
    });
  });

  describe("2. Persistent IP brute-force tracker (2-minute block)", () => {
    it("allows up to 4 failed attempts, blocks IP for 2 minutes on 5th failure, and unlocks after 2 minutes", async () => {
      const t0 = new Date("2026-11-17T10:00:00.000Z");

      for (let i = 1; i < LOGIN_MAX_FAILED_ATTEMPTS; i++) {
        const res = await recordFailedLoginAttempt(
          attackerIp,
          new Date(t0.getTime() + i * 1000)
        );
        expect(res.blocked).toBe(false);
        expect(res.attempts).toBe(i);
        expect(res.remainingAttempts).toBe(LOGIN_MAX_FAILED_ATTEMPTS - i);
      }

      // 5th failed attempt triggers 2-minute (120s) IP block
      const tTrigger = new Date(t0.getTime() + 10_000);
      const blockedRes = await recordFailedLoginAttempt(attackerIp, tTrigger);
      expect(blockedRes.blocked).toBe(true);
      expect(blockedRes.attempts).toBe(LOGIN_MAX_FAILED_ATTEMPTS);
      expect(blockedRes.remainingAttempts).toBe(0);
      expect(blockedRes.retryAfterSeconds).toBe(120);
      expect(blockedRes.headers.get("Retry-After")).toBe("120");

      // Check status 45 seconds later -> still blocked (~75s left) without extending block
      const tDuringBlock = new Date(tTrigger.getTime() + 45_000);
      const retryAttempt = await recordFailedLoginAttempt(attackerIp, tDuringBlock);
      expect(retryAttempt.blocked).toBe(true);
      expect(retryAttempt.retryAfterSeconds).toBe(75);

      const statusDuringBlock = await checkLoginRateLimitStatus(attackerIp, tDuringBlock);
      expect(statusDuringBlock.blocked).toBe(true);
      expect(statusDuringBlock.retryAfterSeconds).toBe(75);

      // Different IP is completely unaffected
      const otherStatus = await checkLoginRateLimitStatus(otherIp, tDuringBlock);
      expect(otherStatus.blocked).toBe(false);
      expect(otherStatus.remainingAttempts).toBe(LOGIN_MAX_FAILED_ATTEMPTS);

      // Exactly after 2 minutes -> IP is unblocked
      const tAfterBlock = new Date(tTrigger.getTime() + LOGIN_BLOCK_DURATION_MS);
      const statusAfter = await checkLoginRateLimitStatus(attackerIp, tAfterBlock);
      expect(statusAfter.blocked).toBe(false);
      expect(statusAfter.remainingAttempts).toBe(LOGIN_MAX_FAILED_ATTEMPTS);
    });

    it("clears failed attempts on successful login", async () => {
      const t0 = new Date("2026-11-17T10:00:00.000Z");
      await recordFailedLoginAttempt(attackerIp, t0);
      await recordFailedLoginAttempt(attackerIp, new Date(t0.getTime() + 1000));

      const beforeClear = await checkLoginRateLimitStatus(attackerIp, new Date(t0.getTime() + 2000));
      expect(beforeClear.attempts).toBe(2);

      await clearLoginAttempts(attackerIp);

      const afterClear = await checkLoginRateLimitStatus(attackerIp, new Date(t0.getTime() + 3000));
      expect(afterClear.attempts).toBe(0);
      expect(afterClear.blocked).toBe(false);
    });
  });

  describe("3. authorizeCredentials enforcement", () => {
    it("blocks IP on 5th wrong password and rejects even valid password during 2-minute block without DB user lookup", async () => {
      const req = new NextRequest("http://localhost/api/auth/callback/credentials", {
        method: "POST",
        headers: { "x-forwarded-for": attackerIp },
      });

      // Attempts 1..4 return null
      for (let i = 0; i < 4; i++) {
        const result = await authorizeCredentials(
          { email: userEmail, password: "wrong-password" },
          req
        );
        expect(result).toBeNull();
      }

      // Attempt 5 throws LoginRateLimitError with rate_limited_120 code
      await expect(
        authorizeCredentials({ email: userEmail, password: "wrong-password" }, req)
      ).rejects.toMatchObject({
        code: "rate_limited_120",
      });

      mockPrisma.user.findUnique.mockClear();

      // Subsequent attempt with VALID password while IP is blocked is rejected BEFORE user lookup
      let caughtError: unknown = null;
      try {
        await authorizeCredentials({ email: userEmail, password: validPassword }, req);
      } catch (err) {
        caughtError = err;
      }

      expect(caughtError).toBeInstanceOf(LoginRateLimitError);
      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled();

      // Another IP can log in normally
      const cleanReq = new NextRequest("http://localhost/api/auth/callback/credentials", {
        method: "POST",
        headers: { "x-forwarded-for": otherIp },
      });
      const validUser = await authorizeCredentials(
        { email: userEmail, password: validPassword },
        cleanReq
      );
      expect(validUser?.email).toBe(userEmail);
    });

    it("clears prior failed attempts when user logs in with valid credentials before threshold", async () => {
      const req = new NextRequest("http://localhost/api/auth/callback/credentials", {
        method: "POST",
        headers: { "x-forwarded-for": attackerIp },
      });

      await authorizeCredentials({ email: userEmail, password: "wrong" }, req);
      await authorizeCredentials({ email: userEmail, password: "wrong" }, req);

      const user = await authorizeCredentials({ email: userEmail, password: validPassword }, req);
      expect(user?.id).toBe("user-1");

      const status = await checkLoginRateLimitStatus(attackerIp);
      expect(status.attempts).toBe(0);
      expect(status.blocked).toBe(false);
    });
  });

  describe("4. NextAuth route handler & /api/auth/login-status", () => {
    it("returns HTTP 429 with Retry-After and X-Auth-Return-Redirect compatible url when IP is blocked", async () => {
      // Trigger 5 failures for attackerIp
      for (let i = 0; i < LOGIN_MAX_FAILED_ATTEMPTS; i++) {
        await recordFailedLoginAttempt(attackerIp);
      }

      // Request from next-auth/react client (X-Auth-Return-Redirect: 1)
      const clientReq = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
        method: "POST",
        headers: {
          "x-forwarded-for": attackerIp,
          "X-Auth-Return-Redirect": "1",
        },
      });

      const clientRes = await nextAuthPost(clientReq);
      expect(clientRes.status).toBe(429);
      expect(Number(clientRes.headers.get("Retry-After"))).toBeGreaterThan(0);
      expect(clientRes.headers.get("X-RateLimit-Remaining")).toBe("0");

      const clientJson = await clientRes.json();
      expect(clientJson.error.code).toBe("RATE_LIMIT_EXCEEDED");
      expect(clientJson.url).toContain("error=CredentialsSignin");
      expect(clientJson.url).toContain("code=rate_limited_");
      expect(mockHandlersPost).not.toHaveBeenCalled();

      // Direct API / curl attack without X-Auth-Return-Redirect
      const directReq = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
        method: "POST",
        headers: { "x-forwarded-for": attackerIp },
      });

      const directRes = await nextAuthPost(directReq);
      expect(directRes.status).toBe(429);
      const directJson = await directRes.json();
      expect(directJson.success).toBe(false);
      expect(directJson.error.code).toBe("RATE_LIMIT_EXCEEDED");
      expect(mockHandlersPost).not.toHaveBeenCalled();

      // GET /api/auth/login-status reports blocked: true for attackerIp and false for otherIp
      const blockedStatusReq = new NextRequest("http://localhost:3000/api/auth/login-status", {
        headers: { "x-forwarded-for": attackerIp },
      });
      const blockedStatusRes = await loginStatusGet(blockedStatusReq);
      expect(blockedStatusRes.status).toBe(200);
      const blockedStatusJson = await blockedStatusRes.json();
      expect(blockedStatusJson.data.blocked).toBe(true);
      expect(blockedStatusJson.data.retryAfterSeconds).toBeGreaterThan(0);

      const cleanStatusReq = new NextRequest("http://localhost:3000/api/auth/login-status", {
        headers: { "x-forwarded-for": otherIp },
      });
      const cleanStatusRes = await loginStatusGet(cleanStatusReq);
      const cleanStatusJson = await cleanStatusRes.json();
      expect(cleanStatusJson.data.blocked).toBe(false);
      expect(cleanStatusJson.data.remainingAttempts).toBe(LOGIN_MAX_FAILED_ATTEMPTS);
    });

    it("upgrades response to HTTP 429 when handlers.POST returns rate_limited code on 5th attempt", async () => {
      mockHandlersPost.mockResolvedValueOnce(
        NextResponse.json({
          url: "http://localhost:3000/login?error=CredentialsSignin&code=rate_limited_120",
        })
      );

      const req = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
        method: "POST",
        headers: {
          "x-forwarded-for": attackerIp,
          "X-Auth-Return-Redirect": "1",
        },
      });

      const res = await nextAuthPost(req);
      expect(res.status).toBe(429);
      expect(res.headers.get("Retry-After")).toBe("120");
      const json = await res.json();
      expect(json.url).toContain("code=rate_limited_120");
    });

    it("counts MissingCSRF brute-force POSTs and blocks IP after 5 invalid attempts", async () => {
      for (let i = 0; i < 4; i++) {
        mockHandlersPost.mockResolvedValueOnce(
          NextResponse.json({
            url: "http://localhost:3000/login?error=MissingCSRF",
          })
        );
        const req = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
          method: "POST",
          headers: {
            "x-forwarded-for": attackerIp,
            "X-Auth-Return-Redirect": "1",
          },
        });
        const res = await nextAuthPost(req);
        expect(res.status).toBe(200);
      }

      // 5th MissingCSRF attempt triggers the 2-minute IP block
      mockHandlersPost.mockResolvedValueOnce(
        NextResponse.json({
          url: "http://localhost:3000/login?error=MissingCSRF",
        })
      );
      const req5 = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
        method: "POST",
        headers: {
          "x-forwarded-for": attackerIp,
          "X-Auth-Return-Redirect": "1",
        },
      });
      const res5 = await nextAuthPost(req5);
      expect(res5.status).toBe(429);
      expect(res5.headers.get("Retry-After")).toBe("120");
    });
  });
});
