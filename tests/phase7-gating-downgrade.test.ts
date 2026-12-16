import { describe, it, expect, beforeEach, vi } from "vitest";

// Mocking NextAuth session
vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

// Mocking Plan Quota helper
vi.mock("@/lib/domain/plans", () => ({
  getUserActivePlan: vi.fn(),
  checkSiteQuota: vi.fn(),
  checkPublishQuota: vi.fn(),
  getPlanConfig: vi.fn(),
}));

// Mocking require-site-owner helper
vi.mock("@/lib/auth/require-site-owner", () => ({
  requireSiteOwner: vi.fn(),
}));

// Mocking Activity Logger
vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

// Mocking next/cache
vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findUnique: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
    $transaction: vi.fn().mockImplementation(async (cb) => {
      if (typeof cb === "function") {
        return cb({
          site: {
            updateMany: vi.fn().mockResolvedValue({ count: 1 }),
          },
        });
      }
      return Promise.all(cb);
    }),
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { checkSiteQuota, checkPublishQuota, getUserActivePlan } from "@/lib/domain/plans";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { POST as createSitePOST } from "@/app/api/sites/route";
import { POST as publishSitePOST } from "@/app/api/sites/[id]/publish/route";
import { POST as downgradeSelectionPOST } from "@/app/api/billing/downgrade-selection/route";
import { NextRequest } from "next/server";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;
const mockCheckSiteQuota = checkSiteQuota as unknown as ReturnType<typeof vi.fn>;
const mockCheckPublishQuota = checkPublishQuota as unknown as ReturnType<typeof vi.fn>;
const mockGetUserActivePlan = getUserActivePlan as unknown as ReturnType<typeof vi.fn>;
const mockRequireSiteOwner = requireSiteOwner as unknown as ReturnType<typeof vi.fn>;
const mockSiteFindMany = prisma.site.findMany as unknown as ReturnType<typeof vi.fn>;

describe("Phase 7.4 & 7.5 — Plan Gating & Downgrade Selection API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Phase 7.4 — Plan Gating", () => {
    it("POST /api/sites mengembalikan 402 QUOTA_EXCEEDED jika kuota buat situs tercapai", async () => {
      mockAuth.mockResolvedValue({
        user: { id: "user-1" },
      });

      mockCheckSiteQuota.mockResolvedValue({
        allowed: false,
        currentCount: 1,
        limit: 1,
        plan: { name: "Starter" },
      });

      const req = new NextRequest("http://localhost:3000/api/sites", {
        method: "POST",
        body: JSON.stringify({
          title: "Klinik Baru",
          businessTypeId: "klinik",
          layoutId: "classic",
          themeId: "forest",
        }),
      });

      const res = await createSitePOST(req);
      const json = await res.json();

      expect(res.status).toBe(402);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("QUOTA_EXCEEDED");
    });

    it("POST /api/sites/:id/publish mengembalikan 402 QUOTA_EXCEEDED jika kuota situs published tercapai", async () => {
      mockRequireSiteOwner.mockResolvedValue({
        authorized: true,
        user: { id: "user-1" },
        site: { id: "site-1", slug: "klinik-demo", draftData: {}, status: "draft" },
      });

      mockCheckPublishQuota.mockResolvedValue({
        allowed: false,
        currentPublishedCount: 1,
        limit: 1,
        plan: { name: "Starter" },
      });

      const req = new NextRequest("http://localhost:3000/api/sites/site-1/publish", {
        method: "POST",
        body: JSON.stringify({}),
      });

      const params = Promise.resolve({ id: "site-1" });
      const res = await publishSitePOST(req, { params });
      const json = await res.json();

      expect(res.status).toBe(402);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("QUOTA_EXCEEDED");
    });
  });

  describe("Phase 7.5 — Downgrade Site Selection API (FR-12)", () => {
    it("POST /api/billing/downgrade-selection mengembalikan 401 jika unauthenticated", async () => {
      mockAuth.mockResolvedValue(null);

      const req = new NextRequest("http://localhost:3000/api/billing/downgrade-selection", {
        method: "POST",
        body: JSON.stringify({ activeSiteIds: [] }),
      });

      const res = await downgradeSelectionPOST(req);
      expect(res.status).toBe(401);
    });

    it("POST /api/billing/downgrade-selection mengembalikan 400 jika jumlah situs terpilih melebihi maxPublishedSites", async () => {
      mockAuth.mockResolvedValue({
        user: { id: "user-1" },
      });

      mockGetUserActivePlan.mockResolvedValue({
        id: "starter",
        name: "Starter",
        maxPublishedSites: 1,
      });

      const uuid1 = "11111111-1111-4111-a111-111111111111";
      const uuid2 = "22222222-2222-4222-a222-222222222222";

      const req = new NextRequest("http://localhost:3000/api/billing/downgrade-selection", {
        method: "POST",
        body: JSON.stringify({ activeSiteIds: [uuid1, uuid2] }),
      });

      const res = await downgradeSelectionPOST(req);
      const json = await res.json();

      expect(res.status).toBe(400);
      expect(json.error.code).toBe("EXCEEDS_PLAN_LIMIT");
    });

    it("POST /api/billing/downgrade-selection berhasil memperbarui situs terpilih ke 'published' dan situs selebihnya ke 'offline_downgraded'", async () => {
      mockAuth.mockResolvedValue({
        user: { id: "user-1" },
      });

      mockGetUserActivePlan.mockResolvedValue({
        id: "starter",
        name: "Starter",
        maxPublishedSites: 1,
      });

      const uuid1 = "11111111-1111-4111-a111-111111111111";
      const uuid2 = "22222222-2222-4222-a222-222222222222";

      mockSiteFindMany.mockResolvedValue([
        { id: uuid1, slug: "site-online", status: "published" },
        { id: uuid2, slug: "site-offline", status: "published" },
      ]);

      const req = new NextRequest("http://localhost:3000/api/billing/downgrade-selection", {
        method: "POST",
        body: JSON.stringify({ activeSiteIds: [uuid1] }),
      });

      const res = await downgradeSelectionPOST(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.onlineSites).toBe(1);
      expect(json.data.offlineSites).toBe(1);
    });
  });
});
