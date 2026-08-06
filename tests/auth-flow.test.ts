import { describe, it, expect, afterAll } from "vitest";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { POST as registerHandler } from "@/app/api/auth/register/route";
import { POST as forgotHandler } from "@/app/api/auth/forgot/route";
import { POST as verifyOtpHandler } from "@/app/api/auth/verify-otp/route";
import { POST as resetPasswordHandler } from "@/app/api/auth/reset-password/route";

const testEmail = `flow-${Date.now()}@test.com`;

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: testEmail } });
  await prisma.$disconnect();
});

describe("Alur registrasi", () => {
  it("Register menyimpan passwordHash ter-hash, bukan plaintext", async () => {
    const req = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email: testEmail, password: "password123", name: "Test User" }),
    });
    const res = await registerHandler(req);
    expect(res.status).toBe(201);

    const user = await prisma.user.findUnique({ where: { email: testEmail } });
    expect(user?.passwordHash).not.toBe("password123");
    expect(await bcrypt.compare("password123", user!.passwordHash!)).toBe(true);
  });

  it("Register dengan email yang sama -> 409", async () => {
    const req = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email: testEmail, password: "password123" }),
    });
    const res = await registerHandler(req);
    expect(res.status).toBe(409);
  });
});

describe("Alur forgot password (OTP)", () => {
  it("Forgot -> generate OTP di VerificationToken", async () => {
    const req = new NextRequest("http://localhost/api/auth/forgot", {
      method: "POST",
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
      body: JSON.stringify({ email: testEmail, otp: "000000" }),
    });
    const res = await verifyOtpHandler(req);
    expect(res.status).toBe(400);
  });

  it("Reset password dengan OTP benar -> sukses & password berubah", async () => {
    const token = await prisma.verificationToken.findFirst({ where: { identifier: testEmail } });
    const req = new NextRequest("http://localhost/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ email: testEmail, otp: token!.token, password: "newpassword456" }),
    });
    const res = await resetPasswordHandler(req);
    expect(res.status).toBe(200);

    const user = await prisma.user.findUnique({ where: { email: testEmail } });
    expect(await bcrypt.compare("newpassword456", user!.passwordHash!)).toBe(true);
  });
});
