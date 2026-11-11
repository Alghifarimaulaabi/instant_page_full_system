import { NextRequest } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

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

    const { email, password } = validation.data;
    const secretCode = (validation.data.token || validation.data.otp || "").trim();
    const normalizedEmail = email.toLowerCase().trim();
    const linkIdentifier = `forgot-password:${normalizedEmail}`;
    const candidateIdentifiers = [normalizedEmail, linkIdentifier];

    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        token: secretCode,
        identifier: { in: candidateIdentifiers },
      },
    });

    if (!verificationToken) {
      return errorResponse(
        "INVALID_TOKEN",
        "Token reset atau kode OTP tidak valid atau tidak ditemukan.",
        400
      );
    }

    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.deleteMany({
        where: { identifier: { in: candidateIdentifiers } },
      });
      return errorResponse(
        "TOKEN_EXPIRED",
        "Token atau kode OTP telah kedaluwarsa. Silakan minta ulang kode reset.",
        400
      );
    }

    const user =
      (await prisma.user.findUnique({ where: { email: normalizedEmail } })) ||
      (await prisma.user.findFirst({
        where: { email: { equals: normalizedEmail, mode: "insensitive" } },
      }));

    if (!user) {
      return errorResponse("USER_NOT_FOUND", "Pengguna tidak ditemukan", 404);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    await prisma.verificationToken.deleteMany({
      where: { identifier: { in: candidateIdentifiers } },
    });

    await logActivity(user.id, "PASSWORD_RESET", { email: user.email });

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
