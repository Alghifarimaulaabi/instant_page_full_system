import { NextRequest } from "next/server";
import { z } from "zod";
import { successResponse, errorResponse } from "@/lib/api-response";
import { checkPersistentRateLimit, extractClientIp } from "@/lib/rate-limit";
import {
  OTP_VERIFY_IP_LIMIT,
  OTP_VERIFY_IP_WINDOW_MS,
  resetPasswordWithSecret,
} from "@/lib/auth/password-reset";

export const runtime = "nodejs";

const resetPasswordSchema = z
  .object({
    email: z
      .string({ error: "Email wajib diisi" })
      .trim()
      .email("Format email tidak valid"),
    token: z.string().trim().optional(),
    otp: z.string().trim().optional(),
    password: z
      .string({ error: "Password wajib diisi" })
      .min(8, "Password minimal 8 karakter"),
  })
  .refine((data) => Boolean(data.token || data.otp), {
    message: "Token reset atau kode OTP wajib diisi",
    path: ["token"],
  });

export async function POST(req: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return errorResponse("INVALID_INPUT", "Format JSON tidak valid", 400);
    }

    const validation = resetPasswordSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const ipLimit = await checkPersistentRateLimit({
      scope: "reset-password:ip",
      identifier: extractClientIp(req),
      limit: OTP_VERIFY_IP_LIMIT,
      windowMs: OTP_VERIFY_IP_WINDOW_MS,
    });

    if (!ipLimit.success) {
      return errorResponse(
        "RATE_LIMIT_EXCEEDED",
        `Terlalu banyak percobaan reset kata sandi. Silakan coba lagi dalam ${ipLimit.retryAfterSeconds} detik.`,
        429,
        { retryAfterSeconds: ipLimit.retryAfterSeconds },
        ipLimit.headers
      );
    }

    const { email, password } = validation.data;
    const secretCode = (validation.data.token || validation.data.otp || "").trim();

    const result = await resetPasswordWithSecret({
      email,
      secretCode,
      newPassword: password,
    });

    if (!result.ok) {
      return errorResponse(
        result.code,
        result.message,
        result.status,
        null,
        ipLimit.headers
      );
    }

    return successResponse(
      {
        message: "Kata sandi Anda berhasil diperbarui. Silakan login.",
      },
      200,
      {},
      ipLimit.headers
    );
  } catch (error) {
    console.error("Reset Password Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses pembaruan kata sandi",
      500
    );
  }
}
