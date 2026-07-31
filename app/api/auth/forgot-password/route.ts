import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { generateSecureToken, sendPasswordResetEmail } from "@/lib/email";

const forgotPasswordSchema = z.object({
  email: z.string().email("Format email tidak valid"),
});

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
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // For security reasons, if user is not found, return success response without sending email
    if (!user) {
      return successResponse({
        message: "Jika email terdaftar, instruksi pemulihan telah dikirim.",
      });
    }

    const token = generateSecureToken();
    const identifier = `forgot-password:${email}`;
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour expiration

    // Delete existing token if any
    await prisma.verificationToken.deleteMany({
      where: { identifier },
    });

    // Create new verification token in DB
    await prisma.verificationToken.create({
      data: {
        identifier,
        token,
        expires,
      },
    });

    // Send reset email with token link
    await sendPasswordResetEmail(email, token);

    return successResponse({
      message: "Instruksi pemulihan kata sandi telah dikirim ke email Anda.",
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
