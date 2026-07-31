import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { generateSecureToken, sendVerificationEmail } from "@/lib/email";

const sendVerificationSchema = z.object({
  email: z.string().email("Format email tidak valid"),
});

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

    await prisma.verificationToken.deleteMany({
      where: { identifier },
    });

    await prisma.verificationToken.create({
      data: {
        identifier,
        token,
        expires,
      },
    });

    await sendVerificationEmail(email, token);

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
