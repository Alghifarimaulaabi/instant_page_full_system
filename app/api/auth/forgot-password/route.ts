import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import {
  isSmtpConfigured,
  resolveBaseUrl,
  sendPasswordResetEmail,
} from "@/lib/email";
import { extractClientIp } from "@/lib/rate-limit";
import {
  clearPasswordResetTokens,
  enforceForgotPasswordRateLimit,
  issuePasswordResetTokens,
} from "@/lib/auth/password-reset";

export const runtime = "nodejs";

const forgotPasswordSchema = z.object({
  email: z
    .string({ error: "Email wajib diisi" })
    .trim()
    .email("Format email tidak valid"),
});

function getRequestOrigin(req: NextRequest): string {
  const forwardedProto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const forwardedHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  if (forwardedProto && forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  const host = req.headers.get("host")?.trim();
  if (host) {
    const proto = req.nextUrl.protocol.replace(":", "") || "http";
    return `${proto}://${host}`;
  }
  return req.nextUrl.origin;
}

export async function POST(req: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return errorResponse("INVALID_INPUT", "Format JSON tidak valid", 400);
    }

    const validation = forgotPasswordSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input email tidak valid",
        400,
        validation.error.format()
      );
    }

    const email = validation.data.email.toLowerCase().trim();
    const smtpConfigured = isSmtpConfigured();

    if (!smtpConfigured && process.env.NODE_ENV === "production") {
      return errorResponse(
        "EMAIL_NOT_CONFIGURED",
        "Layanan pengiriman email belum dikonfigurasi oleh administrator.",
        503
      );
    }

    const clientIp = extractClientIp(req);
    const rateLimit = await enforceForgotPasswordRateLimit(email, clientIp);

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

    if (!user) {
      return successResponse(
        {
          message: "Jika email terdaftar, instruksi pemulihan telah dikirim.",
          deliveryMode: smtpConfigured ? ("smtp" as const) : ("dev" as const),
        },
        200,
        {},
        rateLimit.headers
      );
    }

    const { otp, token } = await issuePasswordResetTokens(email, {
      includeLinkToken: true,
    });

    // In production, never trust raw Host/X-Forwarded-Host headers for password reset links.
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? resolveBaseUrl()
        : resolveBaseUrl(getRequestOrigin(req));

    const sent = await sendPasswordResetEmail(email, token!, otp, baseUrl);

    if (smtpConfigured && !sent) {
      await clearPasswordResetTokens(email).catch(() => {});
      return errorResponse(
        "EMAIL_SEND_FAILED",
        "Gagal mengirim email pemulihan kata sandi. Silakan periksa konfigurasi SMTP.",
        500
      );
    }

    if (!smtpConfigured) {
      return successResponse(
        {
          message: "Kode OTP dan tautan reset kata sandi telah dibuat (mode pengembangan).",
          deliveryMode: "dev" as const,
          devOtp: otp,
          devResetPath: `/reset-password?token=${token}&email=${encodeURIComponent(email)}`,
        },
        200,
        {},
        rateLimit.headers
      );
    }

    return successResponse(
      {
        message: "Kode OTP dan instruksi pemulihan kata sandi telah dikirim ke email Anda.",
        deliveryMode: "smtp" as const,
      },
      200,
      {},
      rateLimit.headers
    );
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses permintaan reset kata sandi",
      500
    );
  }
}
