import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

const verifyEmailSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  token: z.string().min(1, "Token verifikasi wajib diisi"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = verifyEmailSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const { email, token } = validation.data;
    const normalizedEmail = email.toLowerCase().trim();
    const identifier = `verify-email:${normalizedEmail}`;

    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        identifier,
        token,
      },
    });

    if (!verificationToken) {
      return errorResponse(
        "INVALID_TOKEN",
        "Token verifikasi tidak valid atau tidak ditemukan.",
        400
      );
    }

    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.deleteMany({
        where: { identifier },
      });
      return errorResponse(
        "TOKEN_EXPIRED",
        "Token verifikasi telah kedaluwarsa. Silakan minta email verifikasi baru.",
        400
      );
    }

    const updatedUser = await prisma.user.update({
      where: { email: normalizedEmail },
      data: { emailVerified: new Date() },
    });

    await prisma.verificationToken.deleteMany({
      where: { identifier },
    });

    return successResponse({
      email: updatedUser.email,
      emailVerified: updatedUser.emailVerified,
      message: "Email berhasil diverifikasi.",
    });
  } catch (error) {
    console.error("Verify Email Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses verifikasi email",
      500
    );
  }
}
