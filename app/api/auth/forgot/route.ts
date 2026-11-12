import { z } from "zod";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendOtpEmail } from "@/lib/mailer";
import { isSmtpConfigured } from "@/lib/email";
import { errorResponse } from "@/lib/api-response";
import { extractClientIp } from "@/lib/rate-limit";
import {
  clearPasswordResetTokens,
  enforceForgotPasswordRateLimit,
  issuePasswordResetTokens,
} from "@/lib/auth/password-reset";

export const runtime = "nodejs";

const schema = z.object({ email: z.string().trim().email() });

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
          error: { code: "VALIDATION_ERROR", message: parsed.error.message },
        },
        { status: 400 }
      );
    }

    const smtpConfigured = isSmtpConfigured();
    if (!smtpConfigured && process.env.NODE_ENV === "production") {
      return errorResponse(
        "EMAIL_NOT_CONFIGURED",
        "Layanan pengiriman email belum dikonfigurasi oleh administrator.",
        503
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const rateLimit = await enforceForgotPasswordRateLimit(
      email,
      extractClientIp(req)
    );

    if (!rateLimit.allowed) {
      return errorResponse(
        rateLimit.code,
        rateLimit.message,
        429,
        { retryAfterSeconds: rateLimit.retryAfterSeconds },
        rateLimit.headers
      );
    }

    const user =
      (await prisma.user.findUnique({ where: { email } })) ||
      (await prisma.user.findFirst({
        where: { email: { equals: email, mode: "insensitive" } },
      }));

    // Selalu return sukses walau email tidak ditemukan (anti user-enumeration)
    if (user) {
      const { otp } = await issuePasswordResetTokens(email, {
        includeLinkToken: false,
        otpTtlMs: 10 * 60 * 1000,
      });

      const sent = await sendOtpEmail(email, otp);
      if (smtpConfigured && !sent) {
        await clearPasswordResetTokens(email).catch(() => {});
        return errorResponse(
          "EMAIL_SEND_FAILED",
          "Gagal mengirim kode OTP ke email. Silakan coba lagi.",
          500
        );
      }
    }

    return NextResponse.json(
      { success: true, data: { sent: true }, error: null, meta: {} },
      { status: 200, headers: rateLimit.headers }
    );
  } catch (error) {
    console.error("Forgot OTP Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses permintaan kode OTP",
      500
    );
  }
}
