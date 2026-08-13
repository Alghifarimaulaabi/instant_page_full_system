import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";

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

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findMany: vi.fn(),
    },
    lead: {
      findMany: vi.fn(),
    },
    customDomain: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
    },
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getUserActivePlan } from "@/lib/domain/plans";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { POST as domainPOST } from "@/app/api/sites/[id]/domain/route";
import { POST as domainVerifyPOST } from "@/app/api/sites/[id]/domain/verify/route";
import { GET as leadsGET } from "@/app/api/leads/route";

describe("Phase 7 — Starter Package Feature Gating (Custom Domain & CSV Export)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Custom Domain Feature Gating", () => {
    it("POST /api/sites/:id/domain mengembalikan 403 FORBIDDEN jika pengguna di paket Starter", async () => {
      (requireSiteOwner as any).mockResolvedValue({
        authorized: true,
        user: { id: "user-starter" },
        site: { id: "site-1" },
      });

      (getUserActivePlan as any).mockResolvedValue({
        id: "starter",
        name: "Starter",
        customDomainAllowed: false,
        leadExportAllowed: false,
      });

      const req = new NextRequest("http://localhost:3000/api/sites/site-1/domain", {
        method: "POST",
        body: JSON.stringify({ domain: "mybusiness.com" }),
      });

      const params = Promise.resolve({ id: "site-1" });
      const res = await domainPOST(req, { params });
      const json = await res.json();

      expect(res.status).toBe(403);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("FORBIDDEN");
      expect(json.error.message).toContain("Custom Domain");
    });

    it("POST /api/sites/:id/domain berhasil mendaftarkan domain jika pengguna di paket Growth", async () => {
      (requireSiteOwner as any).mockResolvedValue({
        authorized: true,
        user: { id: "user-growth" },
        site: { id: "site-1" },
      });

      (getUserActivePlan as any).mockResolvedValue({
        id: "growth",
        name: "Growth",
        customDomainAllowed: true,
        leadExportAllowed: true,
      });

      (prisma.customDomain.findUnique as any).mockResolvedValue(null);
      (prisma.customDomain.upsert as any).mockResolvedValue({
        id: "cd-1",
        siteId: "site-1",
        domain: "mybusiness.com",
        status: "pending",
      });

      const req = new NextRequest("http://localhost:3000/api/sites/site-1/domain", {
        method: "POST",
        body: JSON.stringify({ domain: "mybusiness.com" }),
      });

      const params = Promise.resolve({ id: "site-1" });
      const res = await domainPOST(req, { params });
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.domain).toBe("mybusiness.com");
    });

    it("POST /api/sites/:id/domain/verify mengembalikan 403 FORBIDDEN jika pengguna di paket Starter", async () => {
      (requireSiteOwner as any).mockResolvedValue({
        authorized: true,
        user: { id: "user-starter" },
        site: { id: "site-1" },
      });

      (getUserActivePlan as any).mockResolvedValue({
        id: "starter",
        name: "Starter",
        customDomainAllowed: false,
      });

      const req = new NextRequest("http://localhost:3000/api/sites/site-1/domain/verify", {
        method: "POST",
      });

      const params = Promise.resolve({ id: "site-1" });
      const res = await domainVerifyPOST(req, { params });
      const json = await res.json();

      expect(res.status).toBe(403);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("FORBIDDEN");
    });
  });

  describe("CSV Lead Export Feature Gating", () => {
    it("GET /api/leads?format=csv mengembalikan 403 FORBIDDEN jika pengguna di paket Starter", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-starter" },
      });

      (getUserActivePlan as any).mockResolvedValue({
        id: "starter",
        name: "Starter",
        leadExportAllowed: false,
      });

      const req = new NextRequest("http://localhost:3000/api/leads?format=csv");
      const res = await leadsGET(req);
      const json = await res.json();

      expect(res.status).toBe(403);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("FORBIDDEN");
      expect(json.error.message).toContain("Ekspor Data Prospek (CSV)");
    });

    it("GET /api/leads?format=csv mengembalikan 200 text/csv jika pengguna di paket Pro", async () => {
      (auth as any).mockResolvedValue({
        user: { id: "user-pro" },
      });

      (getUserActivePlan as any).mockResolvedValue({
        id: "pro",
        name: "Pro",
        leadExportAllowed: true,
      });

      (prisma.site.findMany as any).mockResolvedValue([{ id: "site-1" }]);
      (prisma.lead.findMany as any).mockResolvedValue([
        {
          id: "lead-1",
          name: "Budi",
          phone: "081234567890",
          message: "Halo test",
          status: "new",
          createdAt: new Date(),
          site: { title: "Landing Pro", slug: "landing-pro" },
        },
      ]);

      const req = new NextRequest("http://localhost:3000/api/leads?format=csv");
      const res = await leadsGET(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toBe("text/csv");
      const csvText = await res.text();
      expect(csvText).toContain("ID,Nama,Telepon,Pesan,Landing Page,Status,Tanggal");
      expect(csvText).toContain("Budi");
    });
  });
});
