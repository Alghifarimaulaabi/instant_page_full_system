import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { prisma } from "@/lib/prisma";
import { POST as trackHandler } from "@/app/api/analytics/track/route";
import { GET as siteAnalyticsHandler } from "@/app/api/sites/[id]/analytics/route";
import { GET as dashboardOverviewHandler } from "@/app/api/dashboard/overview/route";
import { NextRequest } from "next/server";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { auth } from "@/auth";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;

describe("Site Analytics System Tests", () => {
  let testUser: any;
  let otherUser: any;
  let publishedSite: any;
  let draftSite: any;
  let testSub: any;

  beforeAll(async () => {
    // Create test users
    testUser = await prisma.user.create({
      data: {
        email: `analytics-user-${Date.now()}@example.com`,
        name: "Analytics Test User",
        role: "user",
      },
    });

    otherUser = await prisma.user.create({
      data: {
        email: `analytics-other-${Date.now()}@example.com`,
        name: "Analytics Other User",
        role: "user",
      },
    });

    // Create active subscription on 'growth' plan for testUser
    testSub = await prisma.subscription.create({
      data: {
        userId: testUser.id,
        plan: "growth",
        status: "active",
        currentPeriodEnd: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      },
    });

    // Create published site
    publishedSite = await prisma.site.create({
      data: {
        userId: testUser.id,
        title: "Published Site For Analytics",
        slug: `analytics-site-${Date.now()}`,
        status: "published",
        businessTypeId: "klinik-gigi",
        layoutId: "classic",
        themeId: "modern-blue",
        draftData: {},
        publishedData: { root: { props: { title: "Published Site" } } },
      },
    });

    // Create draft site
    draftSite = await prisma.site.create({
      data: {
        userId: testUser.id,
        title: "Draft Site",
        slug: `draft-site-${Date.now()}`,
        status: "draft",
        businessTypeId: "klinik-gigi",
        layoutId: "classic",
        themeId: "modern-blue",
        draftData: {},
      },
    });
  });

  afterAll(async () => {
    // Cleanup
    if (publishedSite) {
      await prisma.siteVisitorLog.deleteMany({ where: { siteId: publishedSite.id } });
      await prisma.siteAnalyticsDaily.deleteMany({ where: { siteId: publishedSite.id } });
      await prisma.site.deleteMany({ where: { id: publishedSite.id } });
    }
    if (draftSite) {
      await prisma.site.deleteMany({ where: { id: draftSite.id } });
    }
    if (testSub) {
      await prisma.subscription.deleteMany({ where: { id: testSub.id } });
    }
    if (testUser) {
      await prisma.user.deleteMany({ where: { id: testUser.id } });
    }
    if (otherUser) {
      await prisma.user.deleteMany({ where: { id: otherUser.id } });
    }
    await prisma.$disconnect();
  });

  describe("1. Track Route (/api/analytics/track)", () => {
    it("Harus mengabaikan request dari bot atau crawler", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Googlebot/2.1 (+http://www.google.com/bot.html)",
          "content-type": "application/json",
        },
        body: JSON.stringify({ siteId: publishedSite.id }),
      });

      const res = await trackHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.ignored).toBe("bot");
    });

    it("Tidak boleh mencatat analytics untuk website yang belum dipublikasikan (draft)", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          "content-type": "application/json",
        },
        body: JSON.stringify({ siteId: draftSite.id }),
      });

      const res = await trackHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(false);
      expect(json.reason).toBe("site_not_published");
    });

    it("Berhasil mencatat kunjungan pertama (new unique visitor)", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
          "x-forwarded-for": "203.0.113.195",
          "content-type": "application/json",
        },
        body: JSON.stringify({ siteId: publishedSite.id, path: `/${publishedSite.slug}` }),
      });

      const res = await trackHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.isNewVisitor).toBe(true);

      // Verify in DB
      const todayMidnight = new Date();
      todayMidnight.setUTCHours(0, 0, 0, 0);

      const daily = await prisma.siteAnalyticsDaily.findUnique({
        where: {
          siteId_date: {
            siteId: publishedSite.id,
            date: todayMidnight,
          },
        },
      });

      expect(daily).not.toBeNull();
      expect(daily?.views).toBe(1);
      expect(daily?.visitors).toBe(1);
    });

    it("Kunjungan berulang dari visitor yang sama di hari yang sama hanya menambah views, bukan visitors", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
          "x-forwarded-for": "203.0.113.195",
          "content-type": "application/json",
        },
        body: JSON.stringify({ siteId: publishedSite.id, path: `/${publishedSite.slug}` }),
      });

      const res = await trackHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.isNewVisitor).toBe(false);

      const todayMidnight = new Date();
      todayMidnight.setUTCHours(0, 0, 0, 0);

      const daily = await prisma.siteAnalyticsDaily.findUnique({
        where: {
          siteId_date: {
            siteId: publishedSite.id,
            date: todayMidnight,
          },
        },
      });

      expect(daily?.views).toBe(2);
      expect(daily?.visitors).toBe(1);
    });
  });

  describe("2. Per-Site Analytics API & Plan Gating (/api/sites/[id]/analytics)", () => {
    it("Menolak akses jika user belum login", async () => {
      mockAuth.mockResolvedValueOnce(null);

      const req = new NextRequest(`http://localhost:3000/api/sites/${publishedSite.id}/analytics`);
      const res = await siteAnalyticsHandler(req, { params: Promise.resolve({ id: publishedSite.id }) });
      const json = await res.json();

      expect(res.status).toBe(401);
      expect(json.success).toBe(false);
    });

    it("Menolak akses jika diakses oleh user yang bukan pemilik website", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: otherUser.id, role: "user" },
      });

      const req = new NextRequest(`http://localhost:3000/api/sites/${publishedSite.id}/analytics`);
      const res = await siteAnalyticsHandler(req, { params: Promise.resolve({ id: publishedSite.id }) });
      const json = await res.json();

      expect(res.status).toBe(403);
      expect(json.success).toBe(false);
    });

    it("Mengembalikan data analytics lengkap untuk pemilik website berpaket Growth", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, role: "user" },
      });

      const req = new NextRequest(`http://localhost:3000/api/sites/${publishedSite.id}/analytics?period=30d`);
      const res = await siteAnalyticsHandler(req, { params: Promise.resolve({ id: publishedSite.id }) });
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.site.id).toBe(publishedSite.id);
      expect(json.data.summary.totalViews).toBe(2);
      expect(json.data.summary.totalVisitors).toBe(1);
      expect(Array.isArray(json.data.timeline)).toBe(true);
    });
  });

  describe("3. Dashboard Overview Integration (/api/dashboard/overview)", () => {
    it("Mengembalikan data sites yang sudah diperkaya dengan statistik analytics dan activePlan", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, role: "user" },
      });

      const req = new NextRequest("http://localhost:3000/api/dashboard/overview");
      const res = await dashboardOverviewHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.sites.length).toBeGreaterThanOrEqual(2);
      expect(json.data.activePlan.analyticsAllowed).toBe(true);

      const targetSite = json.data.sites.find((s: any) => s.id === publishedSite.id);
      expect(targetSite).toBeDefined();
      expect(targetSite.analytics).toBeDefined();
      expect(targetSite.analytics.views).toBe(2);
      expect(targetSite.analytics.visitors).toBe(1);
      expect(targetSite.analytics.todayViews).toBe(2);
      expect(targetSite.analytics.todayVisitors).toBe(1);
    });
  });
});
