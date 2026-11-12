import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { isSmtpConfigured } from "@/lib/email";

export const runtime = "nodejs";

export async function GET() {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    // Check DB status
    let dbStatus = "operational";
    try {
      await prisma.$queryRaw`SELECT 1`;
    } catch {
      dbStatus = "error";
    }

    const isStorageOperational = Boolean(
      (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) ||
        (process.env.MINIO_ENDPOINT &&
          (process.env.MINIO_ACCESS_KEY || process.env.MINIO_ROOT_USER))
    );

    const mailerOperational = isSmtpConfigured();

    return successResponse({
      system: {
        platformName: "InstanPage Core Engine",
        version: "1.2.0",
        environment: process.env.NODE_ENV || "development",
        maintenanceMode: false,
      },
      health: {
        database: dbStatus,
        storage: isStorageOperational ? "operational" : "not_configured",
        mailer: mailerOperational ? "operational" : "not_configured",
        paymentGateway: process.env.MIDTRANS_SERVER_KEY ? "operational" : "sandbox_active",
      },
    });
  } catch (error) {
    console.error("GET /api/admin/settings error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil pengaturan admin", 500);
  }
}
