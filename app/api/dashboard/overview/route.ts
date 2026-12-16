import type { NextRequest } from "next/server";
import type { Prisma } from "@/app/generated/prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, NO_STORE_HEADERS } from "@/lib/api-response";
import { getUserActiveSubscriptionDetail } from "@/lib/domain/plans";

export const dynamic = "force-dynamic";

export async function GET(req?: NextRequest) {
  void req;
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;

    // 1. Fetch core data: sites and active subscription plan details
    const [sites, activeDetail] = await Promise.all([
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
      getUserActiveSubscriptionDetail(userId).catch(() => null),
    ]);

    const plan = activeDetail ? activeDetail.plan : null;

    const siteIds = sites.map((s) => s.id);

    // 2. Fetch leads (safely)
    let leads: Prisma.LeadGetPayload<{
      include: { site: { select: { title: true; slug: true } } };
    }>[] = [];
    if (siteIds.length > 0) {
      try {
        leads = await prisma.lead.findMany({
          where: { siteId: { in: siteIds } },
          include: {
            site: { select: { title: true, slug: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 100,
        });
      } catch (leadsError) {
        console.error("[DASHBOARD_LEADS_FETCH_ERROR]", leadsError);
      }
    }

    // 3. Fetch analytics (safely isolated so missing analytics tables will never break sites/leads)
    const analyticsMap = new Map<string, { views: number; visitors: number }>();
    const todayAnalyticsMap = new Map<string, { views: number; visitors: number }>();

    if (siteIds.length > 0) {
      try {
        const todayDate = new Date();
        const todayMidnight = new Date(Date.UTC(todayDate.getUTCFullYear(), todayDate.getUTCMonth(), todayDate.getUTCDate()));

        const [analyticsAgg, todayAnalytics] = await Promise.all([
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
        ]);

        for (const agg of analyticsAgg) {
          analyticsMap.set(agg.siteId, {
            views: agg._sum.views || 0,
            visitors: agg._sum.visitors || 0,
          });
        }

        for (const item of todayAnalytics) {
          todayAnalyticsMap.set(item.siteId, {
            views: item.views || 0,
            visitors: item.visitors || 0,
          });
        }
      } catch (analyticsError) {
        // Graceful fallback if analytics table has not been migrated yet in production
        console.warn("[DASHBOARD_ANALYTICS_FALLBACK] Analytics table not ready or error:", analyticsError);
      }
    }

    // 4. Enrich sites with analytics
    const sitesWithAnalytics = sites.map((site) => ({
      ...site,
      analytics: {
        views: analyticsMap.get(site.id)?.views || 0,
        visitors: analyticsMap.get(site.id)?.visitors || 0,
        todayViews: todayAnalyticsMap.get(site.id)?.views || 0,
        todayVisitors: todayAnalyticsMap.get(site.id)?.visitors || 0,
      },
    }));

    return successResponse(
      {
        sites: sitesWithAnalytics,
        leads,
        hasActivePlan: !!plan,
        activePlan: {
          id: plan ? plan.id : null,
          name: plan ? plan.name : "Belum Berlangganan",
          maxSites: plan ? plan.maxSites : 0,
          maxPublishedSites: plan ? plan.maxPublishedSites : 0,
          customDomainAllowed: plan ? plan.customDomainAllowed : false,
          leadExportAllowed: plan ? plan.leadExportAllowed : true,
          analyticsAllowed: plan ? plan.analyticsAllowed : false,
          noBranding: plan ? plan.noBranding : false,
          isTrial: activeDetail?.isTrial ?? false,
          status: activeDetail?.status ?? "none",
          trialEndsAt: activeDetail?.trialEndsAt ?? null,
        },
      },
      200,
      {},
      NO_STORE_HEADERS
    );
  } catch (error) {
    console.error("[GET_DASHBOARD_OVERVIEW_CRITICAL_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data dashboard", 500);
  }
}
