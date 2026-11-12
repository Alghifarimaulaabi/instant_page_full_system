import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import {
  generateSecureToken,
  isSmtpConfigured,
  resolveBaseUrl,
  sendVerificationEmail,
} from "@/lib/email";

export const runtime = "nodejs";

const sendVerificationSchema = z.object({
  email: z.string().trim().email("Format email tidak valid"),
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
    const validation = sendVerificationSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input email tidak valid",
        400,
        validation.error.format()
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

    const email = validation.data.email.toLowerCase().trim();
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return errorResponse("USER_NOT_FOUND", "Pengguna tidak ditemukan", 404);
    }

    const token = generateSecureToken();
    const identifier = `verify-email:${email}`;
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours expiration

    await prisma.$transaction(async (tx) => {
      await tx.verificationToken.deleteMany({
        where: { identifier },
      });

      await tx.verificationToken.create({
        data: {
          identifier,
          token,
          expires,
        },
      });
    });

    const baseUrl =
      process.env.NODE_ENV === "production"
        ? resolveBaseUrl()
        : resolveBaseUrl(getRequestOrigin(req));

    const sent = await sendVerificationEmail(email, token, baseUrl);
    if (smtpConfigured && !sent) {
      await prisma.verificationToken.deleteMany({ where: { identifier } }).catch(() => {});
      return errorResponse(
        "EMAIL_SEND_FAILED",
        "Gagal mengirim email verifikasi. Silakan periksa konfigurasi SMTP.",
        500
      );
    }

    return successResponse({
      message: "Email verifikasi telah berhasil dikirim.",
    });
  } catch (error) {
    console.error("Send Verification Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses pengiriman email verifikasi",
      500
    );
  }
}
