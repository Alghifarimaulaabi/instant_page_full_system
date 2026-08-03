import { NextRequest } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

const resetPasswordSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  token: z.string().min(1, "Token reset wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = resetPasswordSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const { email, token, password } = validation.data;
    const normalizedEmail = email.toLowerCase().trim();
    const identifier = `forgot-password:${normalizedEmail}`;

    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        identifier,
        token,
      },
    });

    if (!verificationToken) {
      return errorResponse(
        "INVALID_TOKEN",
        "Token reset kata sandi tidak valid atau tidak ditemukan.",
        400
      );
    }

    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.deleteMany({
        where: { identifier },
      });
      return errorResponse(
        "TOKEN_EXPIRED",
        "Token reset kata sandi telah kedaluwarsa. Silakan minta link baru.",
        400
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return errorResponse("USER_NOT_FOUND", "Pengguna tidak ditemukan", 404);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email: normalizedEmail },
      data: { passwordHash },
    });

    // Delete used verification token
    await prisma.verificationToken.deleteMany({
      where: { identifier },
    });

    return successResponse({
      message: "Kata sandi Anda berhasil diperbarui. Silakan login.",
    });
  } catch (error) {
    console.error("Reset Password Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses pembaruan kata sandi",
      500
    );
  }
}
