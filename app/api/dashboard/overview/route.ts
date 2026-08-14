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

    // Derive siteIds from existing sites result — no second query needed
    const siteIds = sites.map((s) => s.id);

    const leads = siteIds.length > 0
      ? await prisma.lead.findMany({
          where: { siteId: { in: siteIds } },
          include: {
            site: { select: { title: true, slug: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 100,
        })
      : [];

    return successResponse({
      sites,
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
