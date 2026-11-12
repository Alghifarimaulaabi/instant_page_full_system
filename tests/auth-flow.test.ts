import { describe, it, expect, afterAll, beforeAll, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import type { AdapterUser } from "next-auth/adapters";
import { prisma } from "@/lib/prisma";
import { createSanitizedPrismaAdapter } from "@/lib/auth/adapter";
import { hashRateLimitIdentifier } from "@/lib/rate-limit";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { auth } from "@/auth";
import { POST as registerHandler } from "@/app/api/auth/register/route";
import { POST as forgotPasswordHandler } from "@/app/api/auth/forgot-password/route";
import { POST as forgotHandler } from "@/app/api/auth/forgot/route";
import { POST as verifyOtpHandler } from "@/app/api/auth/verify-otp/route";
import { POST as resetPasswordHandler } from "@/app/api/auth/reset-password/route";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;

const timestamp = Date.now();
const testClientIp = `198.51.100.${timestamp % 200}`;
const testEmail = `flow-${timestamp}@test.com`;
const oauthEmail = `oauth-${timestamp}@test.com`;
const forgotFlowEmail = `forgot-${timestamp}@test.com`;

beforeAll(() => {
  vi.stubEnv("SMTP_HOST", "");
  vi.stubEnv("SMTP_USER", "");
  vi.stubEnv("SMTP_PASS", "");
});

beforeEach(() => {
  mockAuth.mockResolvedValue(null);
});

afterAll(async () => {
  vi.unstubAllEnvs();
  await prisma.authRateLimit.deleteMany({
    where: {
      key: {
        in: [
          `forgot-password:ip:${hashRateLimitIdentifier(testClientIp)}`,
          `forgot-password:email:${hashRateLimitIdentifier(testEmail)}`,
          `forgot-password:email:${hashRateLimitIdentifier(forgotFlowEmail)}`,
          `verify-otp:ip:${hashRateLimitIdentifier(testClientIp)}`,
          `reset-password:ip:${hashRateLimitIdentifier(testClientIp)}`,
        ],
      },
    },
  }).catch(() => {});
  await prisma.verificationToken.deleteMany({
    where: {
      identifier: {
        in: [
          testEmail,
          `forgot-password:${testEmail}`,
          forgotFlowEmail,
          `forgot-password:${forgotFlowEmail}`,
        ],
      },
    },
  });
  await prisma.user.deleteMany({
    where: { email: { in: [testEmail, oauthEmail, forgotFlowEmail] } },
  });
  await prisma.$disconnect();
});

describe("Alur registrasi (#8 name required & #5 guard)", () => {
  it("Register tanpa name atau name hanya spasi -> 400", async () => {
    const reqMissing = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email: `missing-name-${timestamp}@test.com`, password: "password123" }),
    });
    const resMissing = await registerHandler(reqMissing);
    expect(resMissing.status).toBe(400);

    const reqBlank = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: `blank-name-${timestamp}@test.com`,
        password: "password123",
        name: "   ",
      }),
    });
    const resBlank = await registerHandler(reqBlank);
    expect(resBlank.status).toBe(400);
  });

  it("Register menyimpan trimmed name & passwordHash ter-hash, bukan plaintext", async () => {
    const req = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: testEmail,
        password: "password123",
        name: "  Test User  ",
      }),
    });
    const res = await registerHandler(req);
    expect(res.status).toBe(201);

    const user = await prisma.user.findUnique({ where: { email: testEmail } });
    expect(user?.name).toBe("Test User");
    expect(user?.passwordHash).not.toBe("password123");
    expect(await bcrypt.compare("password123", user!.passwordHash!)).toBe(true);
  });

  it("Register dengan email yang sama -> 409", async () => {
    const req = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: testEmail,
        password: "password123",
        name: "Duplicate User",
      }),
    });
    const res = await registerHandler(req);
    expect(res.status).toBe(409);
  });

  it("Register saat user sudah login (#5) -> 403 ALREADY_AUTHENTICATED", async () => {
    mockAuth.mockResolvedValueOnce({
      user: { id: "active-user-id", email: "active@test.com", role: "user" },
    });

    const req = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: `blocked-${timestamp}@test.com`,
        password: "password123",
        name: "Blocked User",
      }),
    });
    const res = await registerHandler(req);
    expect(res.status).toBe(403);
    const json = await res.json();
    expect(json.error?.code || json.code).toBe("ALREADY_AUTHENTICATED");
  });
});

describe("Google OAuth adapter sanitization (#6)", () => {
  it("createUser & updateUser mengabaikan field image tanpa PrismaClientValidationError", async () => {
    const adapter = createSanitizedPrismaAdapter(prisma);
    const created = await adapter.createUser!({
      id: "ignored-oauth-id",
      name: "  Google OAuth User  ",
      email: `  ${oauthEmail.toUpperCase()}  `,
      image: "https://lh3.googleusercontent.com/avatar.png",
      emailVerified: null,
    } as AdapterUser);

    expect(created.email).toBe(oauthEmail);
    expect(created.name).toBe("Google OAuth User");
    expect(created.image).toBeNull();

    const fetched = await adapter.getUserByEmail!(`  ${oauthEmail.toUpperCase()} `);
    expect(fetched?.id).toBe(created.id);

    const updated = await adapter.updateUser!({
      id: created.id,
      name: "Updated OAuth Name",
      image: "https://lh3.googleusercontent.com/other.png",
    });
    expect(updated.name).toBe("Updated OAuth Name");

    await adapter.linkAccount!({
      userId: created.id,
      type: "oidc",
      provider: "google",
      providerAccountId: `google-sub-${timestamp}`,
      access_token: "access-token-test",
      token_type: "bearer",
      scope: "openid email profile",
    });

    const byAccount = await adapter.getUserByAccount!({
      provider: "google",
      providerAccountId: `google-sub-${timestamp}`,
    });
    expect(byAccount?.id).toBe(created.id);
  });
});

describe("Alur forgot password (OTP)", () => {
  it("Forgot -> generate OTP di VerificationToken", async () => {
    const req = new NextRequest("http://localhost/api/auth/forgot", {
      method: "POST",
      headers: { "x-forwarded-for": testClientIp },
      body: JSON.stringify({ email: testEmail }),
    });
    const res = await forgotHandler(req);
    expect(res.status).toBe(200);

    const token = await prisma.verificationToken.findFirst({ where: { identifier: testEmail } });
    expect(token).not.toBeNull();
  });

  it("Verify OTP salah -> 400", async () => {
    const req = new NextRequest("http://localhost/api/auth/verify-otp", {
      method: "POST",
      headers: { "x-forwarded-for": testClientIp },
      body: JSON.stringify({ email: testEmail, otp: "000000" }),
    });
    const res = await verifyOtpHandler(req);
    expect(res.status).toBe(400);
  });

  it("Reset password dengan OTP benar -> sukses & password berubah", async () => {
    const token = await prisma.verificationToken.findFirst({ where: { identifier: testEmail } });
    const req = new NextRequest("http://localhost/api/auth/reset-password", {
      method: "POST",
      headers: { "x-forwarded-for": testClientIp },
      body: JSON.stringify({ email: testEmail, otp: token!.token, password: "newpassword456" }),
    });
    const res = await resetPasswordHandler(req);
    expect(res.status).toBe(200);

    const user = await prisma.user.findUnique({ where: { email: testEmail } });
    expect(await bcrypt.compare("newpassword456", user!.passwordHash!)).toBe(true);
  });
});

describe("Alur forgot-password & reset-password lengkap (#7)", () => {
  it("POST /api/auth/forgot-password membuat token link & OTP dan bisa reset via token", async () => {
    const regReq = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: forgotFlowEmail,
        password: "initialpassword123",
        name: "Forgot Flow User",
      }),
    });
    const regRes = await registerHandler(regReq);
    expect(regRes.status).toBe(201);

    const forgotReq = new NextRequest("http://localhost:3000/api/auth/forgot-password", {
      method: "POST",
      headers: { host: "localhost:3000", "x-forwarded-for": testClientIp },
      body: JSON.stringify({ email: forgotFlowEmail }),
    });
    const forgotRes = await forgotPasswordHandler(forgotReq);
    expect(forgotRes.status).toBe(200);
    const forgotJson = await forgotRes.json();
    expect(forgotJson.data.deliveryMode).toBe("dev");
    expect(forgotJson.data.devOtp).toMatch(/^\d{6}$/);

    const verifyReq = new NextRequest("http://localhost/api/auth/verify-otp", {
      method: "POST",
      headers: { "x-forwarded-for": testClientIp },
      body: JSON.stringify({ email: forgotFlowEmail, otp: forgotJson.data.devOtp }),
    });
    const verifyRes = await verifyOtpHandler(verifyReq);
    expect(verifyRes.status).toBe(200);

    const linkToken = await prisma.verificationToken.findFirst({
      where: { identifier: `forgot-password:${forgotFlowEmail}` },
    });
    expect(linkToken).not.toBeNull();

    const resetReq = new NextRequest("http://localhost/api/auth/reset-password", {
      method: "POST",
      headers: { "x-forwarded-for": testClientIp },
      body: JSON.stringify({
        email: forgotFlowEmail,
        token: linkToken!.token,
        password: "brandnewpassword789",
      }),
    });
    const resetRes = await resetPasswordHandler(resetReq);
    expect(resetRes.status).toBe(200);

    const updatedUser = await prisma.user.findUnique({ where: { email: forgotFlowEmail } });
    expect(await bcrypt.compare("brandnewpassword789", updatedUser!.passwordHash!)).toBe(true);

    const remainingTokens = await prisma.verificationToken.findMany({
      where: { identifier: { in: [forgotFlowEmail, `forgot-password:${forgotFlowEmail}`] } },
    });
    expect(remainingTokens).toHaveLength(0);
  });
});
