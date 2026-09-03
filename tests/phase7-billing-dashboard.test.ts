/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, vi } from "vitest";

// Mocking NextAuth session
vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

// Mocking Plan functions
vi.mock("@/lib/domain/plans", () => ({
  getUserActivePlan: vi.fn().mockResolvedValue({
    id: "growth",
    name: "Growth",
    price: 249000,
    maxSites: 5,
    maxPublishedSites: 5,
  }),
  getUserActiveSubscriptionDetail: vi.fn().mockResolvedValue({
    plan: {
      id: "growth",
      name: "Growth",
      price: 249000,
      maxSites: 5,
      maxPublishedSites: 5,
    },
    status: "active",
    isTrial: false,
  }),
  canUserUseTrial: vi.fn().mockResolvedValue(true),
  checkSiteQuota: vi.fn().mockResolvedValue({
    currentCount: 2,
    limit: 5,
    allowed: true,
  }),
  checkPublishQuota: vi.fn().mockResolvedValue({
    currentPublishedCount: 1,
    limit: 5,
    allowed: true,
  }),
}));

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: vi.fn(),
    },
    invoice: {
      findMany: vi.fn(),
    },
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { GET as getSubscriptionGET } from "@/app/api/billing/subscription/route";
import { GET as getInvoicesGET } from "@/app/api/billing/invoices/route";
import { NextRequest } from "next/server";

describe("Phase 7.6 — Billing Dashboard API Endpoints", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET /api/billing/subscription", () => {
    it("mengembalikan 401 jika unauthenticated", async () => {
      (auth as any).mockResolvedValue(null);

      const req = new NextRequest("http://localhost:3000/api/billing/subscription");
      const res = await getSubscriptionGET(req);
      expect(res.status).toBe(401);
    });

    it("mengembalikan detail langganan dan kuota situs untuk user terautentikasi", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-1" },
      });

      (prisma.subscription.findFirst as any).mockResolvedValue({
        id: "sub-1",
        plan: "growth",
        status: "active",
        currentPeriodEnd: new Date("2026-12-31"),
        createdAt: new Date("2026-08-01"),
      });

      const req = new NextRequest("http://localhost:3000/api/billing/subscription");
      const res = await getSubscriptionGET(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.plan.id).toBe("growth");
      expect(json.data.siteQuota.currentCount).toBe(2);
      expect(json.data.publishQuota.currentPublishedCount).toBe(1);
    });
  });

  describe("GET /api/billing/invoices", () => {
    it("mengembalikan 401 jika unauthenticated", async () => {
      (auth as any).mockResolvedValue(null);

      const req = new NextRequest("http://localhost:3000/api/billing/invoices");
      const res = await getInvoicesGET(req);
      expect(res.status).toBe(401);
    });

    it("mengembalikan riwayat invoice milik pengguna", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-1" },
      });

      (prisma.invoice.findMany as any).mockResolvedValue([
        {
          id: "inv-1",
          midtransOrderId: "INV-100",
          amount: 99000,
          status: "paid",
          snapToken: "token-1",
          snapUrl: "https://snap.url/1",
          paidAt: new Date("2026-08-04"),
          createdAt: new Date("2026-08-04"),
          subscription: { plan: "growth" },
        },
      ]);

      const req = new NextRequest("http://localhost:3000/api/billing/invoices");
      const res = await getInvoicesGET(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data).toHaveLength(1);
      expect(json.data[0].midtransOrderId).toBe("INV-100");
    });
  });
});
