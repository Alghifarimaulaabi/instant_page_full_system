import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  PLAN_CONFIGS,
  getPlanConfig,
  getUserActivePlan,
  checkSiteQuota,
  checkPublishQuota,
} from "@/lib/domain/plans";

// Mocking prisma client
vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: vi.fn(),
    },
    site: {
      count: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/prisma";

const mockSubscriptionFindFirst = prisma.subscription.findFirst as unknown as ReturnType<typeof vi.fn>;
const mockSiteCount = prisma.site.count as unknown as ReturnType<typeof vi.fn>;

describe("Phase 7.1 — Subscription Plans & Quota Rules", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("memiliki konfigurasi paket starter (99rb/3bln), growth (249rb/3bln), dan pro (799rb/thn) yang sesuai spesifikasi", () => {
    expect(PLAN_CONFIGS.starter).toBeDefined();
    expect(PLAN_CONFIGS.starter.price).toBe(99000);
    expect(PLAN_CONFIGS.starter.maxSites).toBe(1);
    expect(PLAN_CONFIGS.starter.maxPublishedSites).toBe(1);
    expect(PLAN_CONFIGS.starter.customDomainAllowed).toBe(false);

    expect(PLAN_CONFIGS.growth).toBeDefined();
    expect(PLAN_CONFIGS.growth.price).toBe(249000);
    expect(PLAN_CONFIGS.growth.maxSites).toBe(5);
    expect(PLAN_CONFIGS.growth.maxPublishedSites).toBe(5);
    expect(PLAN_CONFIGS.growth.customDomainAllowed).toBe(true);

    expect(PLAN_CONFIGS.pro).toBeDefined();
    expect(PLAN_CONFIGS.pro.price).toBe(799000);
    expect(PLAN_CONFIGS.pro.maxSites).toBe(20);
    expect(PLAN_CONFIGS.pro.maxPublishedSites).toBe(20);
    expect(PLAN_CONFIGS.pro.customDomainAllowed).toBe(true);
  });

  it("getPlanConfig memberikan fallback ke paket starter jika input invalid/null dan memetakan Free, Business sesuai ID", () => {
    expect(getPlanConfig(null).id).toBe("starter");
    expect(getPlanConfig("unknown_plan").id).toBe("starter");
    expect(getPlanConfig("free").id).toBe("free");
    expect(getPlanConfig("growth").id).toBe("growth");
    expect(getPlanConfig("Growth").id).toBe("growth");
    expect(getPlanConfig("pro").id).toBe("pro");
    expect(getPlanConfig("Pro").id).toBe("pro");
    expect(getPlanConfig("Business").id).toBe("pro");
  });

  it("getUserActivePlan mengambil paket aktif dari DB dan mengembalikan null jika tidak ada paket aktif", async () => {
    // 1. Tanpa subscription -> null (Belum berlangganan)
    mockSubscriptionFindFirst.mockResolvedValue(null);
    const plan1 = await getUserActivePlan("user-1");
    expect(plan1).toBeNull();

    // 2. Ada subscription 'growth' aktif -> growth
    mockSubscriptionFindFirst.mockResolvedValue({
      id: "sub-1",
      userId: "user-1",
      plan: "growth",
      status: "active",
      currentPeriodEnd: new Date(Date.now() + 86400000),
    });
    const plan2 = await getUserActivePlan("user-1");
    expect(plan2?.id).toBe("growth");
  });

  it("checkSiteQuota membatasi pembuatan situs sesuai kuota paket (allowed false jika tanpa paket)", async () => {
    // User tanpa subscription -> plan = null
    mockSubscriptionFindFirst.mockResolvedValue(null);

    mockSiteCount.mockResolvedValue(0);
    const res1 = await checkSiteQuota("user-1");
    expect(res1.allowed).toBe(false);
    expect(res1.limit).toBe(0);

    // User dengan subscription starter
    mockSubscriptionFindFirst.mockResolvedValue({
      id: "sub-starter",
      userId: "user-1",
      plan: "starter",
      status: "active",
    });
    mockSiteCount.mockResolvedValue(0);
    const res2 = await checkSiteQuota("user-1");
    expect(res2.allowed).toBe(true);
    expect(res2.limit).toBe(1);
  });

  it("checkPublishQuota membatasi publikasi situs sesuai kuota paket", async () => {
    // User pada paket growth (max 5 published sites)
    mockSubscriptionFindFirst.mockResolvedValue({
      id: "sub-2",
      userId: "user-2",
      plan: "growth",
      status: "active",
    });

    // Sudah ada 4 situs published -> allowed mem-publish situs ke-5
    mockSiteCount.mockResolvedValue(4);
    const res1 = await checkPublishQuota("user-2");
    expect(res1.allowed).toBe(true);
    expect(res1.limit).toBe(5);

    // Sudah ada 5 situs published -> not allowed
    mockSiteCount.mockResolvedValue(5);
    const res2 = await checkPublishQuota("user-2");
    expect(res2.allowed).toBe(false);
  });
});
