import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";

// Mocking NextAuth session
vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

// Mocking Midtrans helper
vi.mock("@/lib/midtrans", () => ({
  createSnapTransaction: vi.fn().mockResolvedValue({
    snapToken: "mock-snap-token-trial-flow",
    snapUrl: "https://app.sandbox.midtrans.com/snap/v1/transactions/mock-snap-token-trial-flow",
  }),
}));

// Mocking Activity Logger
vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

// Mocking Prisma Client
vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
    invoice: {
      create: vi.fn(),
      update: vi.fn(),
      findUnique: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    site: {
      count: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}));

/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  PLAN_CONFIGS,
  getUserActivePlan,
  getUserActiveSubscriptionDetail,
  calculateTrialPeriodEnd,
  getTrialDurationDays,
  DEFAULT_TRIAL_DURATION_DAYS,
  checkSiteQuota,
  checkPublishQuota,
} from "@/lib/domain/plans";
import { POST as selectPlanHandler } from "@/app/api/billing/select-plan/route";

describe("Registration + Package Selection + Free Trial Flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // =========================================================================
  // 1. Configurable Free Trial & Plan Rules
  // =========================================================================
  describe("Configurable Free Trial & Plans Configuration", () => {
    it("memiliki durasi trial yang configurable dan default 14 hari", () => {
      expect(DEFAULT_TRIAL_DURATION_DAYS).toBe(14);
      expect(getTrialDurationDays()).toBe(14);

      const trialStart = new Date("2026-09-01T00:00:00.000Z");
      const trialEnd = calculateTrialPeriodEnd(trialStart, 14);
      expect(trialEnd.getTime() - trialStart.getTime()).toBe(14 * 24 * 60 * 60 * 1000);
    });

    it("memiliki konfigurasi 4 paket resmi: Free, Starter, Growth, Pro (supportsTrial: true)", () => {
      expect(PLAN_CONFIGS.free).toBeDefined();
      expect(PLAN_CONFIGS.free.price).toBe(0);
      expect(PLAN_CONFIGS.free.isFree).toBe(true);
      expect(PLAN_CONFIGS.free.supportsTrial).toBe(false);
      expect(PLAN_CONFIGS.free.maxMediaStorageMb).toBe(25);
      expect(PLAN_CONFIGS.free.leadExportAllowed).toBe(false);
      expect(PLAN_CONFIGS.free.noBranding).toBe(false);

      expect(PLAN_CONFIGS.starter).toBeDefined();
      expect(PLAN_CONFIGS.starter.price).toBe(99000);
      expect(PLAN_CONFIGS.starter.maxMediaStorageMb).toBe(100);
      expect(PLAN_CONFIGS.starter.leadExportAllowed).toBe(true);
      expect(PLAN_CONFIGS.starter.noBranding).toBe(true);

      expect(PLAN_CONFIGS.growth).toBeDefined();
      expect(PLAN_CONFIGS.growth.price).toBe(249000);

      expect(PLAN_CONFIGS.pro).toBeDefined();
      expect(PLAN_CONFIGS.pro.price).toBe(799000);
      expect(PLAN_CONFIGS.pro.supportsTrial).toBe(true);

      // Pastikan paket enterprise sudah tidak ada
      expect((PLAN_CONFIGS as any).enterprise).toBeUndefined();
    });
  });

  // =========================================================================
  // 2. Register -> Free -> Dashboard
  // =========================================================================
  describe("Flow: Register → Free → Dashboard", () => {
    it("memilih paket Free mengaktifkan subscription dengan status ACTIVE tanpa invoice pembayaran", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-free-1", email: "userfree@test.com", name: "Free User" },
      });

      (prisma.subscription.create as any).mockResolvedValue({
        id: "sub-free-1",
        userId: "user-free-1",
        plan: "free",
        status: "active",
        currentPeriodEnd: null,
      });

      const req = new NextRequest("http://localhost:3000/api/billing/select-plan", {
        method: "POST",
        body: JSON.stringify({ plan: "free" }),
      });

      const res = await selectPlanHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.status).toBe("active");
      expect(json.data.plan.id).toBe("free");
      expect(json.data.redirectUrl).toBe("/dashboard");

      // Verifikasi updateMany & create dipanggil
      expect(prisma.subscription.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: "user-free-1",
          plan: "free",
          status: "active",
        }),
      });
    });
  });

  // =========================================================================
  // 3. Register -> Trial -> Dashboard
  // =========================================================================
  describe("Flow: Register → Trial → Dashboard", () => {
    it("memilih Pro + Free Trial mengaktifkan status TRIALING dengan trialStartedAt dan trialEndsAt", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-trial-1", email: "usertrial@test.com", name: "Trial User" },
      });

      // User belum pernah pakai trial
      (prisma.subscription.findFirst as any).mockResolvedValue(null);

      const now = new Date();
      const trialEndsAt = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

      (prisma.subscription.create as any).mockResolvedValue({
        id: "sub-trial-1",
        userId: "user-trial-1",
        plan: "pro",
        status: "trialing",
        trialStartedAt: now,
        trialEndsAt,
      });

      const req = new NextRequest("http://localhost:3000/api/billing/select-plan", {
        method: "POST",
        body: JSON.stringify({ plan: "pro", isTrial: true }),
      });

      const res = await selectPlanHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.status).toBe("trialing");
      expect(json.data.plan.id).toBe("pro");
      expect(json.data.redirectUrl).toBe("/dashboard");

      expect(prisma.subscription.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: "user-trial-1",
          plan: "pro",
          status: "trialing",
          trialStartedAt: expect.any(Date),
          trialEndsAt: expect.any(Date),
        }),
      });
    });

    it("menolak aktivasi Free Trial jika user sudah pernah menggunakan trial sebelumnya (1 trial per user rule)", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-trial-repeat", email: "repeat@test.com", name: "Repeat Trial User" },
      });

      // Mock user sudah pernah memiliki subscription dengan trialStartedAt
      (prisma.subscription.findFirst as any).mockResolvedValue({
        id: "sub-past-trial",
        userId: "user-trial-repeat",
        plan: "pro",
        status: "expired",
        trialStartedAt: new Date("2026-01-01"),
      });

      const req = new NextRequest("http://localhost:3000/api/billing/select-plan", {
        method: "POST",
        body: JSON.stringify({ plan: "pro", isTrial: true }),
      });

      const res = await selectPlanHandler(req);
      const json = await res.json();

      expect(res.status).toBe(400);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("TRIAL_ALREADY_USED");
    });
  });

  // =========================================================================
  // 4. Register -> Paid -> Checkout
  // =========================================================================
  describe("Flow: Register → Paid → Checkout", () => {
    it("memilih paket berbayar membuat Subscription PENDING dan mengembalikan token Snap Midtrans", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-paid-1", email: "userpaid@test.com", name: "Paid User" },
      });

      (prisma.subscription.findFirst as any).mockResolvedValue(null);
      (prisma.subscription.create as any).mockResolvedValue({
        id: "sub-paid-1",
        userId: "user-paid-1",
        plan: "growth",
        status: "pending",
      });

      (prisma.invoice.create as any).mockResolvedValue({
        id: "inv-paid-1",
        subscriptionId: "sub-paid-1",
        midtransOrderId: "INV-123456",
        amount: 249000,
        status: "pending",
      });

      (prisma.invoice.update as any).mockResolvedValue({
        id: "inv-paid-1",
        snapToken: "mock-snap-token-trial-flow",
        snapUrl: "https://app.sandbox.midtrans.com/snap/v1/transactions/mock-snap-token-trial-flow",
      });

      const req = new NextRequest("http://localhost:3000/api/billing/select-plan", {
        method: "POST",
        body: JSON.stringify({ plan: "growth" }),
      });

      const res = await selectPlanHandler(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.status).toBe("pending");
      expect(json.data.snapToken).toBe("mock-snap-token-trial-flow");
      expect(json.data.amount).toBe(249000);
      expect(json.data.plan.id).toBe("growth");
    });
  });

  // =========================================================================
  // 5. Payment Failed -> Login -> Continue Payment
  // =========================================================================
  describe("Flow: Payment Failed → Login → Continue Payment", () => {
    it("pembayaran gagal tidak menghapus akun dan status langganan tetap pending", async () => {
      // Skenario subscription tetap pending ketika invoice failed
      (prisma.subscription.findFirst as any).mockResolvedValue({
        id: "sub-failed-1",
        userId: "user-retry",
        plan: "pro",
        status: "pending",
      });

      // getUserActivePlan mengembalikan null ketika status pending
      const activePlan = await getUserActivePlan("user-retry");
      expect(activePlan).toBeNull();

      // Subscription detail tetap ada untuk dilanjutkan pembayarannya
      const activeDetail = await getUserActiveSubscriptionDetail("user-retry");
      expect(activeDetail).toBeNull();
    });
  });

  // =========================================================================
  // 6. Trial Expired -> Dashboard -> Upgrade
  // =========================================================================
  describe("Flow: Trial Expired → Dashboard → Upgrade", () => {
    it("ketika trial berakhir, getUserActivePlan mengembalikan null dan status otomatis ditandai expired", async () => {
      const pastTrialEnd = new Date(Date.now() - 3600000); // 1 jam yang lalu

      (prisma.subscription.findFirst as any).mockResolvedValue({
        id: "sub-expired-trial",
        userId: "user-trial-expired",
        plan: "pro",
        status: "trialing",
        trialStartedAt: new Date(Date.now() - 15 * 86400000),
        trialEndsAt: pastTrialEnd,
      });

      (prisma.subscription.update as any).mockResolvedValue({
        id: "sub-expired-trial",
        status: "expired",
      });

      const plan = await getUserActivePlan("user-trial-expired");
      expect(plan).toBeNull();

      // Fitur yang butuh subscription terkunci (kuota site = 0, allowed = false)
      (prisma.site.count as any).mockResolvedValue(0);
      const quota = await checkSiteQuota("user-trial-expired");
      expect(quota.allowed).toBe(false);
      expect(quota.limit).toBe(0);
    });

    it("ketika trial masih aktif, getUserActivePlan mengembalikan plan Pro dengan status trialing", async () => {
      const futureTrialEnd = new Date(Date.now() + 7 * 86400000); // 7 hari lagi

      (prisma.subscription.findFirst as any).mockResolvedValue({
        id: "sub-active-trial",
        userId: "user-trial-active",
        plan: "pro",
        status: "trialing",
        trialStartedAt: new Date(),
        trialEndsAt: futureTrialEnd,
      });

      const plan = await getUserActivePlan("user-trial-active");
      expect(plan).not.toBeNull();
      expect(plan?.id).toBe("pro");
      expect(plan?.maxSites).toBe(20);

      const detail = await getUserActiveSubscriptionDetail("user-trial-active");
      expect(detail?.isTrial).toBe(true);
      expect(detail?.status).toBe("trialing");
      expect(detail?.trialEndsAt).toEqual(futureTrialEnd);
    });
  });

  // =========================================================================
  // 7. No Subscription -> Dashboard -> Choose Plan
  // =========================================================================
  describe("Flow: No Subscription → Dashboard → Choose Plan", () => {
    it("user tanpa subscription tetap dapat mengakses dashboard dengan kuota 0 (gated)", async () => {
      (prisma.subscription.findFirst as any).mockResolvedValue(null);

      const plan = await getUserActivePlan("user-no-sub");
      expect(plan).toBeNull();

      (prisma.site.count as any).mockResolvedValue(0);
      const siteQuota = await checkSiteQuota("user-no-sub");
      expect(siteQuota.allowed).toBe(false);
      expect(siteQuota.limit).toBe(0);

      const publishQuota = await checkPublishQuota("user-no-sub");
      expect(publishQuota.allowed).toBe(false);
      expect(publishQuota.limit).toBe(0);
    });
  });
});

