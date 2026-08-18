import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan } from "@/lib/domain/plans";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const { id: siteId } = await params;
    const userId = session.user.id;
    const userRole = (session.user as any)?.role;

    // Verify site ownership
    const site = await prisma.site.findUnique({
      where: { id: siteId },
      select: { id: true, userId: true, title: true, slug: true },
    });

    if (!site) {
      return errorResponse("NOT_FOUND", "Situs tidak ditemukan", 404);
    }

    if (site.userId !== userId && userRole !== "superadmin") {
      return errorResponse("FORBIDDEN", "Anda tidak memiliki akses ke data analytics situs ini", 403);
    }

    // Check Plan Gating: Analytics only available on Growth & Pro
    if (userRole !== "superadmin") {
      const plan = await getUserActivePlan(userId);
      if (!plan || !plan.analyticsAllowed) {
        return errorResponse(
          "FEATURE_GATED",
          "Fitur insight analitik pengunjung hanya tersedia di paket Growth dan Pro. Silakan upgrade paket langganan Anda.",
          403
        );
      }
    }

    const { searchParams } = new URL(req.url);
    const period = searchParams.get("period") || "30d"; // 7d | 30d | all

    const now = new Date();
    let startDate: Date | undefined;

    if (period === "7d") {
      startDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 6));
    } else if (period === "30d") {
      startDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 29));
    }

    const dailyRecords = await prisma.siteAnalyticsDaily.findMany({
      where: {
        siteId,
        ...(startDate ? { date: { gte: startDate } } : {}),
      },
      orderBy: { date: "asc" },
      select: {
        date: true,
        views: true,
        visitors: true,
      },
    });

    // Aggregate summary
    const summaryAgg = await prisma.siteAnalyticsDaily.aggregate({
      where: { siteId },
      _sum: {
        views: true,
        visitors: true,
      },
    });

    const todayDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const todayRecord = await prisma.siteAnalyticsDaily.findUnique({
      where: {
        siteId_date: {
          siteId,
          date: todayDate,
        },
      },
      select: {
        views: true,
        visitors: true,
      },
    });

    return successResponse({
      site: {
        id: site.id,
        title: site.title,
        slug: site.slug,
      },
      period,
      summary: {
        totalViews: summaryAgg._sum.views || 0,
        totalVisitors: summaryAgg._sum.visitors || 0,
        todayViews: todayRecord?.views || 0,
        todayVisitors: todayRecord?.visitors || 0,
      },
      timeline: dailyRecords.map((r) => ({
        date: r.date.toISOString().slice(0, 10),
        views: r.views,
        visitors: r.visitors,
      })),
    });
  } catch (error) {
    console.error("[GET_SITE_ANALYTICS_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data analytics situs", 500);
  }
}
