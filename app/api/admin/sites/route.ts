import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const sites = await prisma.site.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return successResponse(sites);
  } catch (error) {
    console.error("GET /api/admin/sites error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil daftar situs admin", 500);
  }
}
