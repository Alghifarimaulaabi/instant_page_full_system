import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan } from "@/lib/domain/plans";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;

    // Fetch sites, leads, and subscription in parallel with Promise.all
    const [sites, plan] = await Promise.all([
      prisma.site.findMany({
        where: { userId },
        select: {
          id: true,
          slug: true,
          title: true,
          status: true,
          businessTypeId: true,
          layoutId: true,
          themeId: true,
          publishedAt: true,
          createdAt: true,
          updatedAt: true,
          seoTitle: true,
          seoDescription: true,
          seoKeywords: true,
          seoOgImage: true,
          socialWhatsapp: true,
          socialInstagram: true,
          customDomain: { select: { domain: true, status: true } },
        },
        orderBy: { updatedAt: "desc" },
      }),
      getUserActivePlan(userId),
    ]);

    // Derive siteIds from existing sites result
    const siteIds = sites.map((s) => s.id);

    const todayDate = new Date();
    const todayMidnight = new Date(Date.UTC(todayDate.getUTCFullYear(), todayDate.getUTCMonth(), todayDate.getUTCDate()));

    // Fetch leads, overall analytics sum, and today's analytics in parallel
    const [leads, analyticsAgg, todayAnalytics] = siteIds.length > 0
      ? await Promise.all([
          prisma.lead.findMany({
            where: { siteId: { in: siteIds } },
            include: {
              site: { select: { title: true, slug: true } },
            },
            orderBy: { createdAt: "desc" },
            take: 100,
          }),
          prisma.siteAnalyticsDaily.groupBy({
            by: ["siteId"],
            where: { siteId: { in: siteIds } },
            _sum: {
              views: true,
              visitors: true,
            },
          }),
          prisma.siteAnalyticsDaily.findMany({
            where: {
              siteId: { in: siteIds },
              date: todayMidnight,
            },
            select: {
              siteId: true,
              views: true,
              visitors: true,
            },
          }),
        ])
      : [[], [], []];

    // Build analytics lookup maps for fast O(1) enrichment
    const analyticsMap = new Map<string, { views: number; visitors: number }>();
    for (const agg of analyticsAgg) {
      analyticsMap.set(agg.siteId, {
        views: agg._sum.views || 0,
        visitors: agg._sum.visitors || 0,
      });
    }

    const todayAnalyticsMap = new Map<string, { views: number; visitors: number }>();
    for (const item of todayAnalytics) {
      todayAnalyticsMap.set(item.siteId, {
        views: item.views || 0,
        visitors: item.visitors || 0,
      });
    }

    const sitesWithAnalytics = sites.map((site) => ({
      ...site,
      analytics: {
        views: analyticsMap.get(site.id)?.views || 0,
        visitors: analyticsMap.get(site.id)?.visitors || 0,
        todayViews: todayAnalyticsMap.get(site.id)?.views || 0,
        todayVisitors: todayAnalyticsMap.get(site.id)?.visitors || 0,
      },
    }));

    return successResponse({
      sites: sitesWithAnalytics,
      leads,
      activePlan: {
        id: plan ? plan.id : "starter",
        name: plan ? plan.name : "Belum Berlangganan",
        maxSites: plan ? plan.maxSites : 0,
        maxPublishedSites: plan ? plan.maxPublishedSites : 0,
        customDomainAllowed: plan ? plan.customDomainAllowed : false,
        leadExportAllowed: plan ? plan.leadExportAllowed : true,
      },
    });
  } catch (error) {
    console.error("[GET_DASHBOARD_OVERVIEW_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data dashboard", 500);
  }
}
