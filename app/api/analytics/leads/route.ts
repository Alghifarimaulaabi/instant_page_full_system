import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

// GET /api/analytics/leads?period=today|week|month|year&chart=line|bar
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Unauthorized", 401);
    }

    const { searchParams } = new URL(req.url);
    const period = searchParams.get("period") || "month";

    const now = new Date();
    let startDate: Date;
    let groupFormat: "hour" | "day" | "month";

    switch (period) {
      case "today":
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        groupFormat = "hour";
        break;
      case "week":
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 6);
        startDate.setHours(0, 0, 0, 0);
        groupFormat = "day";
        break;
      case "year":
        startDate = new Date(now.getFullYear(), 0, 1);
        groupFormat = "month";
        break;
      case "month":
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        groupFormat = "day";
        break;
    }

    // Get user's sites
    const userSites = await prisma.site.findMany({
      where: { userId: session.user.id },
      select: { id: true, title: true, slug: true },
    });

    const siteIds = userSites.map((s) => s.id);

    if (siteIds.length === 0) {
      return successResponse({ chart: [], summary: { total: 0, todayCount: 0, thisWeekCount: 0, thisMonthCount: 0, topSite: null } });
    }

    // Get leads in period
    const leads = await prisma.lead.findMany({
      where: {
        siteId: { in: siteIds },
        createdAt: { gte: startDate },
      },
      select: {
        id: true,
        createdAt: true,
        siteId: true,
      },
      orderBy: { createdAt: "asc" },
    });

    // Summary counts
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(now); weekStart.setDate(now.getDate() - 6); weekStart.setHours(0,0,0,0);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const allLeads = await prisma.lead.findMany({
      where: { siteId: { in: siteIds } },
      select: { id: true, createdAt: true, siteId: true },
    });

    const todayCount = allLeads.filter((l) => l.createdAt >= todayStart).length;
    const thisWeekCount = allLeads.filter((l) => l.createdAt >= weekStart).length;
    const thisMonthCount = allLeads.filter((l) => l.createdAt >= monthStart).length;

    // Top site by leads
    const siteLeadCount: Record<string, number> = {};
    allLeads.forEach((l) => {
      siteLeadCount[l.siteId] = (siteLeadCount[l.siteId] || 0) + 1;
    });
    const topSiteId = Object.entries(siteLeadCount).sort((a, b) => b[1] - a[1])[0]?.[0];
    const topSite = topSiteId ? userSites.find((s) => s.id === topSiteId) || null : null;

    // Build chart data
    const chartMap: Record<string, number> = {};

    if (groupFormat === "hour") {
      // Fill 24 hours
      for (let h = 0; h < 24; h++) {
        const label = `${String(h).padStart(2, "0")}:00`;
        chartMap[label] = 0;
      }
      leads.forEach((lead) => {
        const h = lead.createdAt.getHours();
        const label = `${String(h).padStart(2, "0")}:00`;
        chartMap[label] = (chartMap[label] || 0) + 1;
      });
    } else if (groupFormat === "day") {
      // Fill all days in range
      const current = new Date(startDate);
      while (current <= now) {
        const label = `${current.getDate()}/${current.getMonth() + 1}`;
        chartMap[label] = 0;
        current.setDate(current.getDate() + 1);
      }
      leads.forEach((lead) => {
        const d = lead.createdAt;
        const label = `${d.getDate()}/${d.getMonth() + 1}`;
        chartMap[label] = (chartMap[label] || 0) + 1;
      });
    } else {
      // Fill 12 months
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
      for (let m = 0; m < 12; m++) {
        chartMap[monthNames[m]] = 0;
      }
      leads.forEach((lead) => {
        const m = lead.createdAt.getMonth();
        chartMap[monthNames[m]] = (chartMap[monthNames[m]] || 0) + 1;
      });
    }

    const chart = Object.entries(chartMap).map(([label, leads]) => ({ label, leads }));

    return successResponse({
      chart,
      summary: {
        total: allLeads.length,
        todayCount,
        thisWeekCount,
        thisMonthCount,
        topSite: topSite ? { title: topSite.title, slug: topSite.slug, count: siteLeadCount[topSite.id] || 0 } : null,
      },
    });
  } catch (error) {
    console.error("GET /api/analytics/leads error:", error);
    return errorResponse("SERVER_ERROR", "Internal Server Error", 500);
  }
}
