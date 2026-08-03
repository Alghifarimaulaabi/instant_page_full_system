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
          "Password diperlukan untuk mengkonfirmasi penghapusan akun",
          400
        );
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return errorResponse("WRONG_PASSWORD", "Password tidak cocok", 400);
      }
    }

    // Tandai akun untuk penghapusan
    await prisma.user.update({
      where: { id: userId },
      data: { deletionRequestedAt: new Date() },
    });

    await logActivity(userId, "REQUEST_ACCOUNT_DELETION");

    return successResponse({
      deletionRequestedAt: new Date().toISOString(),
      message: "Permohonan penghapusan akun telah diterima. Akun akan dihapus sesuai ketentuan UU PDP.",
    });
  } catch (error) {
    console.error("POST /api/user/delete-request error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memproses permohonan penghapusan", 500);
  }
}
