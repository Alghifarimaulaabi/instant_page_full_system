import crypto from "crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import {
  generateSecureToken,
  isSmtpConfigured,
  sendPasswordResetEmail,
} from "@/lib/email";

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
    const body = await req.json();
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

    const user =
      (await prisma.user.findUnique({ where: { email } })) ||
      (await prisma.user.findFirst({
        where: { email: { equals: email, mode: "insensitive" } },
      }));

    if (!user) {
      return successResponse({
        message: "Jika email terdaftar, instruksi pemulihan telah dikirim.",
        deliveryMode: smtpConfigured ? ("smtp" as const) : ("dev" as const),
      });
    }

    const token = generateSecureToken();
    const otp = crypto.randomInt(100000, 1000000).toString();
    const linkIdentifier = `forgot-password:${email}`;
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    const linkExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.verificationToken.deleteMany({
      where: {
        identifier: { in: [email, linkIdentifier] },
      },
    });

    await prisma.verificationToken.createMany({
      data: [
        {
          identifier: email,
          token: otp,
          expires: otpExpires,
        },
        {
          identifier: linkIdentifier,
          token,
          expires: linkExpires,
        },
      ],
    });

    const origin = getRequestOrigin(req);
    const sent = await sendPasswordResetEmail(email, token, otp, origin);

    if (smtpConfigured && !sent) {
      return errorResponse(
        "EMAIL_SEND_FAILED",
        "Gagal mengirim email pemulihan kata sandi. Silakan periksa konfigurasi SMTP.",
        500
      );
    }

    if (!smtpConfigured) {
      return successResponse({
        message: "Kode OTP dan tautan reset kata sandi telah dibuat (mode pengembangan).",
        deliveryMode: "dev" as const,
        devOtp: otp,
        devResetPath: `/reset-password?token=${token}&email=${encodeURIComponent(email)}`,
      });
    }

    return successResponse({
      message: "Kode OTP dan instruksi pemulihan kata sandi telah dikirim ke email Anda.",
      deliveryMode: "smtp" as const,
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses permintaan reset kata sandi",
      500
    );
  }
}
