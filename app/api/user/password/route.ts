import { z } from "zod";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const updatePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Password lama wajib diisi"),
  newPassword: z.string().min(8, "Password baru minimal 8 karakter"),
});

// PATCH /api/user/password - Update user password
export async function PATCH(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json();
    const validation = updatePasswordSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400
      );
    }

    const { currentPassword, newPassword } = validation.data;

    // Ambil user dari DB untuk verifikasi password lama
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { passwordHash: true },
    });

    if (!user?.passwordHash) {
      return errorResponse(
        "NO_PASSWORD",
        "Akun ini menggunakan OAuth dan tidak memiliki password. Silakan set password terlebih dahulu.",
        400
      );
    }

    // Verifikasi password lama
    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) {
      return errorResponse("WRONG_PASSWORD", "Password lama tidak cocok", 400);
    }

    // Hash dan simpan password baru
    const newHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: session.user.id },
      data: { passwordHash: newHash },
    });

    await logActivity(session.user.id, "CHANGE_PASSWORD");

    return successResponse({ updated: true });
  } catch (error) {
    console.error("PATCH /api/user/password error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui password", 500);
  }
}
