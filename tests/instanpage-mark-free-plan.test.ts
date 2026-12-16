import { describe, it, expect, beforeEach, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";

// Mock server-side dependencies cleanly so SSR & API routes can be tested deterministically
const mockSubscriptionFindFirst = vi.fn();
const mockSubscriptionUpdate = vi.fn();
const mockSiteFindUnique = vi.fn();
const mockSiteUpdate = vi.fn();
const mockRequireSiteOwner = vi.fn();
const mockLogActivity = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: (...args: unknown[]) => mockSubscriptionFindFirst(...args),
      update: (...args: unknown[]) => mockSubscriptionUpdate(...args),
    },
    site: {
      findUnique: (...args: unknown[]) => mockSiteFindUnique(...args),
      update: (...args: unknown[]) => mockSiteUpdate(...args),
    },
  },
}));

vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: unknown[]) => unknown>(fn: T) => fn,
  revalidateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

vi.mock("@/lib/auth/require-site-owner", () => ({
  requireSiteOwner: (...args: unknown[]) => mockRequireSiteOwner(...args),
}));

vi.mock("@/lib/activity-logger", () => ({
  logActivity: (...args: unknown[]) => mockLogActivity(...args),
}));

import {
  PLAN_CONFIGS,
  normalizePlanId,
  shouldShowBrandingMark,
} from "@/lib/domain/plans";
import { TEMPLATES } from "@/lib/domain/templates";
import { buildInitialPuckData } from "@/lib/domain/content-packs";
import InstanPageMark from "@/components/public/InstanPageMark";
import PuckRenderClient from "@/components/public/PuckRenderClient";
import PuckIframeWrapper from "@/components/Landing/editor/PuckIframeWrapper";
import WizardTemplatePreview from "@/components/Landing/WizardTemplatePreview";
import PublicSlugPage from "@/app/(public)/p/[slug]/page";
import { GET as getSiteById, PUT as putSiteById } from "@/app/api/sites/[id]/route";

describe("InstanPage Top-Right Branding Mark (Free Plan Enforcement)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSubscriptionUpdate.mockResolvedValue({});
  });

  describe("1. Plan Configuration & Domain Helper", () => {
    it("enforces watermark on Free and null/expired plans, and hides only on Paid plans", () => {
      expect(PLAN_CONFIGS.free.noBranding).toBe(false);
      expect(shouldShowBrandingMark(PLAN_CONFIGS.free)).toBe(true);
      expect(shouldShowBrandingMark(null)).toBe(true);
      expect(shouldShowBrandingMark(undefined)).toBe(true);

      expect(PLAN_CONFIGS.starter.noBranding).toBe(true);
      expect(shouldShowBrandingMark(PLAN_CONFIGS.starter)).toBe(false);
      expect(PLAN_CONFIGS.growth.noBranding).toBe(true);
      expect(shouldShowBrandingMark(PLAN_CONFIGS.growth)).toBe(false);
      expect(PLAN_CONFIGS.pro.noBranding).toBe(true);
      expect(shouldShowBrandingMark(PLAN_CONFIGS.pro)).toBe(false);
    });
  });

  describe("2. InstanPageMark UI Component & Top-Right Protection", () => {
    it("renders public floating mark in top-right corner with tamper-resistant styles", () => {
      const html = renderToString(React.createElement(InstanPageMark));

      expect(html).toContain('data-instanpage-mark="true"');
      expect(html).toContain('data-variant="floating"');
      expect(html).toContain("<a ");
      expect(html).toContain("Made with");
      expect(html).toContain("Instan");
      expect(html).toContain("Page");
      expect(html).toContain("position: fixed !important;");
      expect(html).toContain("top: 12px !important;");
      expect(html).toContain("right: 12px !important;");
      expect(html).toContain("z-index: 2147483000 !important;");
      expect(html).toContain("z-index:2147483000");
      expect(html).toContain("visibility: visible !important;");
      expect(html).toContain("opacity: 1 !important;");
    });

    it("renders locked non-navigating badge inside Editor canvas", () => {
      const html = renderToString(
        React.createElement(InstanPageMark, { isEditor: true, variant: "floating" })
      );

      expect(html).toContain('data-instanpage-mark="true"');
      expect(html).toContain('data-locked="true"');
      expect(html).not.toContain("<a ");
      expect(html).toContain("Made with");
      expect(html).toContain("Instan");
    });

    it("renders contained badge inside Wizard live preview", () => {
      const html = renderToString(
        React.createElement(InstanPageMark, { isEditor: true, variant: "contained" })
      );

      expect(html).toContain('data-variant="contained"');
      expect(html).toContain("position: absolute !important;");
      expect(html).toContain("top: 8px !important;");
      expect(html).toContain("right: 8px !important;");
    });
  });

  describe("3. Public Template Renderer (PuckRenderClient) Across All LP Templates", () => {
    it("renders the top-right InstanPage mark on every template layout when showBrandingMark=true and hides when false", () => {
      const uniqueLayouts = Array.from(
        new Set(TEMPLATES.map((tpl) => tpl.layoutId || tpl.id))
      );
      expect(uniqueLayouts.length).toBeGreaterThanOrEqual(8);

      for (const tpl of TEMPLATES) {
        const layoutId = tpl.layoutId || tpl.id;
        const data = buildInitialPuckData({
          businessTypeId: tpl.businessTypeId || tpl.id,
          layoutId,
          themeId: tpl.themeId || "emerald",
          title: `LP ${tpl.name}`,
        });

        // Verify Puck editable content does not embed any removable mark block
        const serializedTypes = (data.content || []).map((c: { type: string }) => String(c.type).toLowerCase());
        expect(serializedTypes.some((t) => t.includes("watermark") || t.includes("brandingmark"))).toBe(false);

        const htmlWithMark = renderToString(
          React.createElement(PuckRenderClient, {
            data: data as unknown as React.ComponentProps<typeof PuckRenderClient>["data"],
            layoutId,
            showBrandingMark: true,
          })
        );
        expect(htmlWithMark).toContain('data-instanpage-mark="true"');
        expect(htmlWithMark).toContain('data-variant="floating"');
        expect(htmlWithMark).toContain("Instan");

        const htmlWithoutMark = renderToString(
          React.createElement(PuckRenderClient, {
            data: data as unknown as React.ComponentProps<typeof PuckRenderClient>["data"],
            layoutId,
            showBrandingMark: false,
          })
        );
        expect(htmlWithoutMark).not.toContain('data-instanpage-mark="true"');
      }
    });

    it("keeps InstanPage mark rendered even if user deletes all Puck sections or overrides theme colors", () => {
      const html = renderToString(
        React.createElement(PuckRenderClient, {
          data: { content: [], root: { props: { title: "Empty" } } } as unknown as React.ComponentProps<typeof PuckRenderClient>["data"],
          layoutId: "lumiere",
          themeOverrides: {
            primary: "#000000",
            secondary: "#000000",
            background: "#000000",
            text: "#000000",
            bodyText: "#000000",
          },
          showBrandingMark: true,
        })
      );

      expect(html).toContain('data-instanpage-mark="true"');
      expect(html).toContain("color: #FFFFFF !important;");
      expect(html).toContain("background-color: rgba(11, 24, 21, 0.90) !important;");
    });
  });

  describe("4. Editor Canvas (PuckIframeWrapper) & Wizard Preview (WizardTemplatePreview)", () => {
    it("renders locked InstanPage mark outside Puck children in PuckIframeWrapper for Free plan", () => {
      const freeEditorHtml = renderToString(
        React.createElement(
          PuckIframeWrapper,
          {
            layoutId: "petcare",
            showBrandingMark: true,
          } as React.ComponentProps<typeof PuckIframeWrapper>,
          React.createElement("div", { "data-testid": "puck-canvas" }, "Puck Canvas")
        )
      );
      expect(freeEditorHtml).toContain("Puck Canvas");
      expect(freeEditorHtml).toContain('data-instanpage-mark="true"');
      expect(freeEditorHtml).toContain('data-locked="true"');

      const paidEditorHtml = renderToString(
        React.createElement(
          PuckIframeWrapper,
          {
            layoutId: "petcare",
            showBrandingMark: false,
          } as React.ComponentProps<typeof PuckIframeWrapper>,
          React.createElement("div", { "data-testid": "puck-canvas" }, "Puck Canvas")
        )
      );
      expect(paidEditorHtml).toContain("Puck Canvas");
      expect(paidEditorHtml).not.toContain('data-instanpage-mark="true"');
    });

    it("renders top-right mark across WizardTemplatePreview templates for Free plan and removes on Paid plan", () => {
      const combos: Array<{ businessType: string; templateVersionId: string }> = [
        { businessType: "klinik-hewan", templateVersionId: "v1" },
        { businessType: "klinik-hewan", templateVersionId: "v2" },
        { businessType: "klinik-hewan", templateVersionId: "v3" },
        { businessType: "klinik-gigi", templateVersionId: "v1" },
        { businessType: "klinik-gigi", templateVersionId: "v2" },
        { businessType: "kuliner", templateVersionId: "kuliner-v1" },
        { businessType: "fashion", templateVersionId: "fashion-v1" },
        { businessType: "ebook", templateVersionId: "ebook-v1" },
        { businessType: "webinar", templateVersionId: "webinar-v1" },
      ];

      for (const combo of combos) {
        const freePreview = renderToString(
          React.createElement(WizardTemplatePreview, {
            ...combo,
            layoutAlignment: "left",
            siteTitle: "Bisnis Saya",
            primaryColor: "#10B981",
            secondaryColor: "#065F46",
            backgroundColor: "#FFFFFF",
            showBrandingMark: true,
          })
        );
        expect(freePreview).toContain('data-instanpage-mark="true"');
        expect(freePreview).toContain('data-variant="contained"');

        const paidPreview = renderToString(
          React.createElement(WizardTemplatePreview, {
            ...combo,
            layoutAlignment: "left",
            siteTitle: "Bisnis Saya",
            primaryColor: "#10B981",
            secondaryColor: "#065F46",
            backgroundColor: "#FFFFFF",
            showBrandingMark: false,
          })
        );
        expect(paidPreview).not.toContain('data-instanpage-mark="true"');
      }
    });
  });

  describe("5. Server SSR (PublicSlugPage) Subscription Enforcement", () => {
    const createPublishedSiteMock = (layoutId = "petcare", extraOverrides: Record<string, unknown> = {}) => ({
      id: "site-123",
      userId: "user-owner-1",
      title: "Klinik Sahabat",
      slug: "klinik-sahabat",
      status: "published",
      suspendedReason: null,
      themeId: "emerald",
      layoutId,
      themeOverrides: {
        primary: "#10B981",
        // Ensure spoofed override keys on themeOverrides cannot hide mark
        noBranding: true,
        showBrandingMark: false,
        ...extraOverrides,
      },
      publishedData: buildInitialPuckData({
        businessTypeId: "klinik-hewan",
        layoutId,
        themeId: "emerald",
        title: "Klinik Sahabat",
      }),
      publishedAt: new Date(),
      updatedAt: new Date(),
      seoTitle: null,
      seoDescription: null,
      seoKeywords: null,
      seoOgImage: null,
    });

    it("always renders InstanPage mark when site owner is on Free plan (even with spoofed themeOverrides)", async () => {
      mockSiteFindUnique.mockResolvedValue(createPublishedSiteMock("smilecare"));
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-free",
        userId: "user-owner-1",
        plan: "free",
        status: "active",
        currentPeriodEnd: null,
        trialEndsAt: null,
      });

      const pageElement = await PublicSlugPage({
        params: Promise.resolve({ slug: "klinik-sahabat" }),
      });
      const html = renderToString(pageElement);

      expect(html).toContain('data-instanpage-mark="true"');
      expect(html).toContain("Made with");
    });

    it("renders InstanPage mark when user has no active subscription or expired trial", async () => {
      mockSiteFindUnique.mockResolvedValue(createPublishedSiteMock("lumiere"));
      mockSubscriptionFindFirst.mockResolvedValue(null);

      const pageNoSub = await PublicSlugPage({
        params: Promise.resolve({ slug: "klinik-sahabat" }),
      });
      expect(renderToString(pageNoSub)).toContain('data-instanpage-mark="true"');

      // Expired trial must fall back to showing mark
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-expired-trial",
        userId: "user-owner-1",
        plan: "pro",
        status: "trialing",
        trialEndsAt: new Date(Date.now() - 86400000),
        currentPeriodEnd: new Date(Date.now() - 86400000),
      });

      const pageExpiredTrial = await PublicSlugPage({
        params: Promise.resolve({ slug: "klinik-sahabat" }),
      });
      expect(renderToString(pageExpiredTrial)).toContain('data-instanpage-mark="true"');
    });

    it("removes InstanPage mark ONLY when owner has active paid plan (starter, growth, pro) or valid pro trial", async () => {
      mockSiteFindUnique.mockResolvedValue(createPublishedSiteMock("mode"));

      for (const paidPlan of ["starter", "growth", "pro"] as const) {
        mockSubscriptionFindFirst.mockResolvedValue({
          id: `sub-${paidPlan}`,
          userId: "user-owner-1",
          plan: paidPlan,
          status: "active",
          currentPeriodEnd: new Date(Date.now() + 86400000 * 30),
        });

        const pagePaid = await PublicSlugPage({
          params: Promise.resolve({ slug: "klinik-sahabat" }),
        });
        expect(renderToString(pagePaid)).not.toContain('data-instanpage-mark="true"');
      }

      // Active Pro 14-day trial
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-trial",
        userId: "user-owner-1",
        plan: "pro",
        status: "trialing",
        trialEndsAt: new Date(Date.now() + 86400000 * 10),
        currentPeriodEnd: new Date(Date.now() + 86400000 * 10),
      });
      const pageTrial = await PublicSlugPage({
        params: Promise.resolve({ slug: "klinik-sahabat" }),
      });
      expect(renderToString(pageTrial)).not.toContain('data-instanpage-mark="true"');
    });
  });

  describe("6. Sites API (/api/sites/:id) Enforcement Against User Tampering", () => {
    it("GET /api/sites/:id exposes showBrandingMark=true for Free users and false for Paid users", async () => {
      mockRequireSiteOwner.mockResolvedValue({
        authorized: true,
        user: { id: "user-1" },
        site: {
          id: "site-1",
          slug: "test-site",
          title: "Test Site",
          draftData: { content: [], root: {} },
        },
      });

      // Free plan
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-free",
        userId: "user-1",
        plan: "free",
        status: "active",
        currentPeriodEnd: null,
      });

      const resFree = await getSiteById({} as unknown as Parameters<typeof getSiteById>[0], {
        params: Promise.resolve({ id: "site-1" }),
      });
      const jsonFree = await resFree.json();
      expect(resFree.status).toBe(200);
      expect(resFree.headers.get("cache-control")).toContain("no-store");
      expect(jsonFree.data.noBranding).toBe(false);
      expect(jsonFree.data.showBrandingMark).toBe(true);

      // Variant / blank subscription strings still enforce Free branding mark
      expect(normalizePlanId("free-plan")).toBe("free");
      expect(normalizePlanId("Gratis")).toBe("free");
      expect(normalizePlanId("   ")).toBe("free");
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-blank",
        userId: "user-1",
        plan: "",
        status: "active",
        currentPeriodEnd: null,
      });
      const resBlankPlan = await getSiteById({} as unknown as Parameters<typeof getSiteById>[0], {
        params: Promise.resolve({ id: "site-1" }),
      });
      const jsonBlankPlan = await resBlankPlan.json();
      expect(jsonBlankPlan.data.showBrandingMark).toBe(true);
      expect(jsonBlankPlan.data.noBranding).toBe(false);

      // Upgraded to Starter plan
      mockSubscriptionFindFirst.mockResolvedValue({
        id: "sub-starter",
        userId: "user-1",
        plan: "starter",
        status: "active",
        currentPeriodEnd: new Date(Date.now() + 86400000),
      });

      const resPaid = await getSiteById({} as unknown as Parameters<typeof getSiteById>[0], {
        params: Promise.resolve({ id: "site-1" }),
      });
      const jsonPaid = await resPaid.json();
      expect(resPaid.status).toBe(200);
      expect(jsonPaid.data.noBranding).toBe(true);
      expect(jsonPaid.data.showBrandingMark).toBe(false);
    });

    it("PUT /api/sites/:id ignores attempts by user to disable branding via request body", async () => {
      mockRequireSiteOwner.mockResolvedValue({
        authorized: true,
        user: { id: "user-1" },
        site: { id: "site-1" },
      });
      mockSiteUpdate.mockResolvedValue({
        id: "site-1",
        title: "Updated Title",
      });

      const req = new Request("http://localhost/api/sites/site-1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Updated Title",
          noBranding: true,
          showBrandingMark: false,
          draftData: { content: [], root: {} },
        }),
      });

      const res = await putSiteById(req as unknown as Parameters<typeof putSiteById>[0], {
        params: Promise.resolve({ id: "site-1" }),
      });
      expect(res.status).toBe(200);

      expect(mockSiteUpdate).toHaveBeenCalledTimes(1);
      const updateCallArg = mockSiteUpdate.mock.calls[0][0];
      expect(updateCallArg.data.noBranding).toBeUndefined();
      expect(updateCallArg.data.showBrandingMark).toBeUndefined();
    });
  });
});
