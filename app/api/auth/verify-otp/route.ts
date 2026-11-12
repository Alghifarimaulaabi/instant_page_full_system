import { z } from "zod";
import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-response";
import { checkPersistentRateLimit, extractClientIp } from "@/lib/rate-limit";
import {
  OTP_VERIFY_IP_LIMIT,
  OTP_VERIFY_IP_WINDOW_MS,
  verifyOtpCode,
} from "@/lib/auth/password-reset";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().email("Format email tidak valid"),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Kode OTP harus 6 digit angka"),
});

export async function POST(req: Request) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return errorResponse("VALIDATION_ERROR", "Format JSON tidak valid", 400);
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message || parsed.error.message,
          },
        },
        { status: 400 }
      );
    }

    const ipLimit = await checkPersistentRateLimit({
      scope: "verify-otp:ip",
      identifier: extractClientIp(req),
      limit: OTP_VERIFY_IP_LIMIT,
      windowMs: OTP_VERIFY_IP_WINDOW_MS,
    });

    if (!ipLimit.success) {
      return errorResponse(
        "RATE_LIMIT_EXCEEDED",
        `Terlalu banyak percobaan verifikasi OTP. Silakan coba lagi dalam ${ipLimit.retryAfterSeconds} detik.`,
        429,
        { retryAfterSeconds: ipLimit.retryAfterSeconds },
        ipLimit.headers
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const otp = parsed.data.otp.trim();

    const result = await verifyOtpCode(email, otp);

    if (!result.ok) {
      return errorResponse(
        result.code,
        result.message,
        result.status,
        null,
        ipLimit.headers
      );
    }

    return NextResponse.json(
      { success: true, data: { verified: true }, error: null, meta: {} },
      { status: 200, headers: ipLimit.headers }
    );
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memverifikasi kode OTP",
      500
    );
  }
}
