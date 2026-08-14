import { z } from "zod";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const deleteRequestSchema = z.object({
  confirmation: z.literal(true, {
    message: "Konfirmasi penghapusan wajib bernilai true",
  }),
  password: z.string().optional(),
});

// POST /api/user/delete-request - Ajukan penghapusan akun (UU PDP FR-16)
export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json();
    const validation = deleteRequestSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400
      );
    }

    const userId = session.user.id;

    // Cek apakah sudah pernah mengajukan
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { passwordHash: true, deletionRequestedAt: true },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "User tidak ditemukan", 404);
    }

    if (user.deletionRequestedAt) {
      return errorResponse(
        "ALREADY_REQUESTED",
        "Permohonan penghapusan akun sudah diajukan sebelumnya",
        409
      );
    }

    // Jika user memiliki password, verifikasi
    if (user.passwordHash) {
      const { password } = validation.data;
      if (!password) {
        return errorResponse(
          "PASSWORD_REQUIRED",
          "Kata sandi diperlukan untuk mengonfirmasi penghapusan akun",
          400
        );
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return errorResponse("WRONG_PASSWORD", "Kata sandi yang Anda masukkan salah", 400);
      }
    }

    // Hapus user dan seluruh data terkait secara permanen via cascade
    await prisma.user.delete({
      where: { id: userId },
    });

    return successResponse({
      message: "Akun Anda telah berhasil dihapus secara permanen.",
    });
  } catch (error) {
    console.error("POST /api/user/delete-request error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memproses penghapusan akun", 500);
  }
}
