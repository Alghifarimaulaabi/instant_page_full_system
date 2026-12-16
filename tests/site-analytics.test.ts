import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { prisma } from "@/lib/prisma";
import { POST as trackHandler } from "@/app/api/analytics/track/route";
import { GET as siteAnalyticsHandler } from "@/app/api/sites/[id]/analytics/route";
import { GET as dashboardOverviewHandler } from "@/app/api/dashboard/overview/route";
import { detectTrafficSource } from "@/lib/services/analytics/traffic-source";
import { resolveGeoLocation } from "@/lib/services/analytics/geoip";
import { parseUserAgent } from "@/lib/services/analytics/device";
import {
  getTrafficSources,
  getGeographicBreakdown,
  getDeviceContribution,
} from "@/lib/services/analytics/analytics-service";
import { NextRequest } from "next/server";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { auth } from "@/auth";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;

describe("Site Analytics System Tests", () => {
  let testUser: { id: string };
  let otherUser: { id: string };
  let publishedSite: { id: string; slug: string };
  let draftSite: { id: string };
  let testSub: { id: string };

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
      await prisma.siteAnalyticsEvent.deleteMany({ where: { siteId: publishedSite.id } });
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

  describe("1. Unit Services: Traffic Source, GeoIP, & Device Parsers", () => {
    it("Traffic Source: Memprioritaskan UTM source di atas Referrer", () => {
      const res = detectTrafficSource({
        utmSource: "instagram",
        referrer: "https://www.google.com/search?q=test",
      });
      expect(res.source).toBe("instagram");
      expect(res.displayName).toBe("Instagram");
    });

    it("Traffic Source: Mendeteksi Google, TikTok, Facebook, WhatsApp, YouTube dari Referrer", () => {
      expect(detectTrafficSource({ referrer: "https://www.google.co.id" }).source).toBe("google");
      expect(detectTrafficSource({ referrer: "https://www.tiktok.com/@user/video" }).source).toBe("tiktok");
      expect(detectTrafficSource({ referrer: "https://l.facebook.com" }).source).toBe("facebook");
      expect(detectTrafficSource({ referrer: "https://web.whatsapp.com" }).source).toBe("whatsapp");
      expect(detectTrafficSource({ referrer: "https://www.youtube.com/watch?v=123" }).source).toBe("youtube");
    });

    it("Traffic Source: Mengembalikan Direct jika tidak ada UTM dan referrer kosong", () => {
      const res = detectTrafficSource({ referrer: null, utmSource: null });
      expect(res.source).toBe("direct");
      expect(res.displayName).toBe("Direct / Tautan Langsung");
    });

    it("Traffic Source: Mengkategorikan external referral domain", () => {
      const res = detectTrafficSource({ referrer: "https://techblog.id/article/1" });
      expect(res.source).toBe("other");
      expect(res.sourceDomain).toBe("techblog.id");
    });

    it("Device Parser: Mendeteksi Mobile, Tablet, dan Desktop dengan andal", () => {
      const iPhoneUA =
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
      const iPadUA =
        "Mozilla/5.0 (iPad; CPU OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1";
      const desktopUA =
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

      const mobileRes = parseUserAgent(iPhoneUA);
      expect(mobileRes.deviceType).toBe("mobile");
      expect(mobileRes.os).toBe("iOS");

      const tabletRes = parseUserAgent(iPadUA);
      expect(tabletRes.deviceType).toBe("tablet");

      const desktopRes = parseUserAgent(desktopUA);
      expect(desktopRes.deviceType).toBe("desktop");
      expect(desktopRes.browser).toBe("Chrome");
      expect(desktopRes.os).toBe("Windows");
    });

    it("GeoIP: Mendukung CDN headers dan fallback private IP", () => {
      const headers = new Headers({
        "cf-ipcountry": "ID",
        "cf-region": "JK",
        "cf-ipcity": "Jakarta",
      });
      const res = resolveGeoLocation("127.0.0.1", headers);
      expect(res.country).toBe("ID");
      expect(res.countryName).toBe("Indonesia");
      expect(res.region).toBe("DKI Jakarta");
      expect(res.city).toBe("Jakarta");

      const localRes = resolveGeoLocation("127.0.0.1");
      expect(localRes.country).toBeNull();
    });
  });

  describe("2. Track Route (/api/analytics/track)", () => {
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

    it("Berhasil mencatat kunjungan pertama dengan Geo, Device, dan Source", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile Safari",
          "x-forwarded-for": "203.0.113.195",
          "cf-ipcountry": "ID",
          "cf-region": "JK",
          "cf-ipcity": "Jakarta",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          siteId: publishedSite.id,
          path: `/${publishedSite.slug}`,
          utmSource: "instagram",
          utmMedium: "bio",
        }),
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

      // Verify event was saved with real data
      const event = await prisma.siteAnalyticsEvent.findFirst({
        where: { siteId: publishedSite.id },
      });
      expect(event).not.toBeNull();
      expect(event?.source).toBe("instagram");
      expect(event?.deviceType).toBe("mobile");
      expect(event?.country).toBe("ID");
      expect(event?.region).toBe("DKI Jakarta");
    });

    it("Kunjungan berulang dari visitor yang sama di hari yang sama hanya menambah views, bukan visitors", async () => {
      const req = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile Safari",
          "x-forwarded-for": "203.0.113.195",
          "cf-ipcountry": "ID",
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

    it("Mencatat beberapa event tambahan dengan variasi device dan traffic sources", async () => {
      // 1. Google from Desktop
      const req1 = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
          "x-forwarded-for": "203.0.113.200",
          "cf-ipcountry": "ID",
          "cf-region": "JB",
          "cf-ipcity": "Bandung",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          siteId: publishedSite.id,
          path: `/${publishedSite.slug}`,
          referrer: "https://www.google.com",
        }),
      });
      await trackHandler(req1);

      // 2. Direct from Tablet
      const req2 = new NextRequest("http://localhost:3000/api/analytics/track", {
        method: "POST",
        headers: {
          "user-agent": "Mozilla/5.0 (iPad; CPU OS 16_5 like Mac OS X) AppleWebKit/605.1.15 Mobile Safari",
          "x-forwarded-for": "203.0.113.205",
          "cf-ipcountry": "ID",
          "cf-region": "JI",
          "cf-ipcity": "Surabaya",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          siteId: publishedSite.id,
          path: `/${publishedSite.slug}`,
        }),
      });
      await trackHandler(req2);
    });
  });

  describe("3. Database Aggregation Services", () => {
    it("getTrafficSources mengembalikan breakdown data riil terurut", async () => {
      const sources = await getTrafficSources(publishedSite.id);
      expect(sources.length).toBeGreaterThan(0);
      const keys = sources.map((s) => s.key);
      expect(keys).toContain("instagram");
      expect(keys).toContain("google");
      expect(keys).toContain("direct");

      const totalPercentage = sources.reduce((sum, s) => sum + s.percentage, 0);
      expect(Math.round(totalPercentage)).toBe(100);
    });

    it("getGeographicBreakdown mengembalikan wilayah riil", async () => {
      const regions = await getGeographicBreakdown(publishedSite.id);
      expect(regions.length).toBeGreaterThan(0);
      const names = regions.map((r) => r.name);
      expect(names.some((n) => n.includes("Jakarta") || n.includes("Bandung") || n.includes("Surabaya"))).toBe(true);
    });

    it("getDeviceContribution mengembalikan proporsi Mobile, Desktop, Tablet", async () => {
      const devices = await getDeviceContribution(publishedSite.id);
      expect(devices.length).toBe(3);
      const mobile = devices.find((d) => d.name.includes("Mobile"));
      const desktop = devices.find((d) => d.name.includes("Desktop"));
      const tablet = devices.find((d) => d.name.includes("Tablet"));

      expect(mobile?.visitors).toBeGreaterThanOrEqual(1);
      expect(desktop?.visitors).toBeGreaterThanOrEqual(1);
      expect(tablet?.visitors).toBeGreaterThanOrEqual(1);
    });
  });

  describe("4. Per-Site Analytics API & Plan Gating (/api/sites/[id]/analytics)", () => {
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

    it("Mengembalikan data analytics lengkap dengan real trafficSources, regions, dan devices", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, role: "user" },
      });

      const req = new NextRequest(`http://localhost:3000/api/sites/${publishedSite.id}/analytics?period=30d`);
      const res = await siteAnalyticsHandler(req, { params: Promise.resolve({ id: publishedSite.id }) });
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.site.id).toBe(publishedSite.id);
      expect(Array.isArray(json.data.timeline)).toBe(true);

      // Validate real data breakdown structures
      expect(Array.isArray(json.data.trafficSources)).toBe(true);
      expect(json.data.trafficSources.length).toBeGreaterThan(0);
      expect(json.data.trafficSources[0].visitors).toBeGreaterThanOrEqual(1);

      expect(Array.isArray(json.data.regions)).toBe(true);
      expect(json.data.regions.length).toBeGreaterThan(0);

      expect(Array.isArray(json.data.devices)).toBe(true);
      expect(json.data.devices.length).toBe(3);
    });
  });

  describe("5. Dashboard Overview Integration (/api/dashboard/overview)", () => {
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

      const targetSite = json.data.sites.find((s: { id: string }) => s.id === publishedSite.id);
      expect(targetSite).toBeDefined();
      expect(targetSite.analytics).toBeDefined();
      expect(targetSite.analytics.views).toBeGreaterThanOrEqual(2);
      expect(targetSite.analytics.visitors).toBeGreaterThanOrEqual(1);
    });
  });
});
