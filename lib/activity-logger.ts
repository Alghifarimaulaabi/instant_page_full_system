import { prisma } from "@/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";

/**
 * Mencatat aktivitas pengguna ke tabel ActivityLog.
 * Dipanggil dari endpoint API setelah aksi penting berhasil.
 *
 * @param userId - UUID pengguna yang melakukan aktivitas
 * @param activity - Kode aktivitas (mis. LOGIN, REGISTER_SUCCESS, CREATE_SITE, DELETE_SITE, UPLOAD_MEDIA, CHANGE_EMAIL, CHANGE_PASSWORD, EXPORT_DATA, REQUEST_ACCOUNT_DELETION)
 * @param details - Metadata konteks tambahan (opsional)
 */
export async function logActivity(
  userId: string,
  activity: string,
  details?: Record<string, unknown>
): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        activity,
        details: details ? (details as Prisma.InputJsonValue) : Prisma.JsonNull,
      },
    });
  } catch (error) {
    // Log ke console tapi jangan gagalkan request utama
    console.error("[ActivityLogger] Gagal mencatat aktivitas:", error);
  }
}
