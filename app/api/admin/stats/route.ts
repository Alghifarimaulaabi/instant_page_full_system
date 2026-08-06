import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const [
      totalUsers,
      totalSites,
      publishedSites,
      suspendedSites,
      draftSites,
      totalSubscriptions,
      recentLogsCount,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.site.count(),
      prisma.site.count({ where: { status: "published" } }),
      prisma.site.count({ where: { status: "suspended" } }),
      prisma.site.count({ where: { status: "draft" } }),
      prisma.subscription.count({ where: { status: "active" } }),
      prisma.activityLog.count(),
    ]);

    const recentLogs = await prisma.activityLog.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    });

    return successResponse({
      stats: {
        totalUsers,
        totalSites,
        publishedSites,
        suspendedSites,
        draftSites,
        totalSubscriptions,
        recentLogsCount,
      },
      recentLogs,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil statistik admin", 500);
  }
}
