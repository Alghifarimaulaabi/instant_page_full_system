import { describe, it, expect, beforeEach, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import type { Data } from "@puckeditor/core";
import messagesId from "@/messages/id.json";

const mockSiteFindUnique = vi.fn();
const mockSiteUpdate = vi.fn();
const mockSubscriptionFindFirst = vi.fn();
const mockRequireSiteOwner = vi.fn();
const mockLogActivity = vi.fn();
const mockRevalidateTag = vi.fn();
const mockRevalidatePath = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: (...args: unknown[]) => mockSubscriptionFindFirst(...args),
    },
    site: {
      findUnique: (...args: unknown[]) => mockSiteFindUnique(...args),
      update: (...args: unknown[]) => mockSiteUpdate(...args),
      findMany: vi.fn().mockResolvedValue([]),
    },
  },
}));

vi.mock("next/cache", () => ({
  unstable_cache: (fn: (...args: unknown[]) => unknown) => fn,
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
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

vi.mock("next-intl", () => ({
  useTranslations: (namespace?: string) => {
    const parts = (namespace || "").split(".").filter(Boolean);
    let node: unknown = messagesId;
    for (const part of parts) {
      node =
        node && typeof node === "object"
          ? (node as Record<string, unknown>)[part]
          : undefined;
    }
    return (key: string, values?: Record<string, string>) => {
      const raw =
        node && typeof node === "object"
          ? (node as Record<string, unknown>)[key]
          : undefined;
      let msg = typeof raw === "string" ? raw : key;
      if (values) {
        for (const [k, v] of Object.entries(values)) {
          msg = msg.replace(new RegExp(`\\{${k}\\}`, "g"), v);
        }
      }
      return msg;
    };
  },
}));

import {
  normalizeWhatsAppDigits,
  cleanWhatsAppDisplayNumber,
  formatWhatsAppDisplay,
  cleanInstagramUsername,
  normalizeInstagramInput,
  buildInstagramUrl,
  extractWhatsAppPrefillText,
  resolveWhatsAppHref,
  resolveInstagramHref,
} from "@/lib/social-links";
import FloatingSocialButtons from "@/components/public/FloatingSocialButtons";
import PuckRenderClient from "@/components/public/PuckRenderClient";
import PuckIframeWrapper from "@/components/Landing/editor/PuckIframeWrapper";
import SocialMediaModal from "@/components/Landing/editor/SocialMediaModal";
import SiteSettingsModal from "@/components/Landing/editor/SiteSettingsModal";
import { EditorHeader } from "@/components/Landing/editor/components/EditorHeader";
import { EditorMobileMenu } from "@/components/Landing/editor/components/EditorMobileMenu";
import PublicSlugPage from "@/app/(public)/p/[slug]/page";
import { PUT as putSiteById } from "@/app/api/sites/[id]/route";
import { buildInitialPuckData } from "@/lib/domain/content-packs";
import { getConfig } from "@/lib/puckeditor/config";
import { SiteSocialProvider } from "@/lib/puckeditor/SiteSocialContext";

type RenderFn = React.ComponentType<Record<string, unknown>>;

describe("Social Media Popup (WhatsApp & Instagram) End-to-End Flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSubscriptionFindFirst.mockResolvedValue({
      id: "sub-starter",
      userId: "user-1",
      plan: "starter",
      status: "active",
      currentPeriodEnd: new Date(Date.now() + 86400000 * 30),
    });
  });

  describe("1. WhatsApp & Instagram Normalization & URL Helpers", () => {
    it("normalizes Indonesian WhatsApp numbers and wa.me/whatsapp.com links consistently", () => {
      expect(normalizeWhatsAppDigits("0812-3456-7890")).toBe("6281234567890");
      expect(normalizeWhatsAppDigits("+62 0812-3456-7890")).toBe("6281234567890");
      expect(normalizeWhatsAppDigits("81234567890")).toBe("6281234567890");
      expect(normalizeWhatsAppDigits("006281234567890")).toBe("6281234567890");
      expect(normalizeWhatsAppDigits("https://wa.me/6281234567890?text=Halo")).toBe("6281234567890");
      expect(
        normalizeWhatsAppDigits("https://api.whatsapp.com/send?phone=081234567890&text=Order")
      ).toBe("6281234567890");
      expect(normalizeWhatsAppDigits("")).toBe("");
      expect(normalizeWhatsAppDigits("+62")).toBe("");
    });

    it("formats display digits for +62 input and published footers", () => {
      expect(cleanWhatsAppDisplayNumber("+62 0812-3456-7890")).toBe("81234567890");
      expect(cleanWhatsAppDisplayNumber("085611223344")).toBe("85611223344");
      expect(formatWhatsAppDisplay("081234567890")).toBe("+62 812-3456-7890");
    });

    it("normalizes Instagram handles & full profile URLs and builds https://instagram.com URLs", () => {
      expect(cleanInstagramUsername("@klinik.senyum")).toBe("klinik.senyum");
      expect(cleanInstagramUsername("https://www.instagram.com/klinik.senyum/?igsh=xyz")).toBe(
        "klinik.senyum"
      );
      expect(cleanInstagramUsername("instagram.com/@mode_jakarta/")).toBe("mode_jakarta");
      expect(normalizeInstagramInput("https://instagram.com/lumiere.id")).toBe("lumiere.id");
      expect(buildInstagramUrl("@bisnis_keren")).toBe("https://instagram.com/bisnis_keren");
      expect(buildInstagramUrl("")).toBe("");
    });

    it("resolves template WA/IG hrefs dynamically when site settings are configured while preserving prefill messages", () => {
      expect(extractWhatsAppPrefillText("https://wa.me/62812?text=Halo%20Admin")).toBe(
        "Halo Admin"
      );

      expect(
        resolveWhatsAppHref({
          siteWhatsapp: "089911223344",
          propHref: "https://wa.me/6281234567890?text=Halo%20Lumiere%20reservasi",
        })
      ).toBe("https://wa.me/6289911223344?text=Halo%20Lumiere%20reservasi");

      expect(
        resolveWhatsAppHref({
          siteWhatsapp: "089911223344",
          propPhone: "6281234567890",
          prefillText: "Halo MODE.",
        })
      ).toBe("https://wa.me/6289911223344?text=Halo%20MODE.");

      // Fallback when site socialWhatsapp is unset
      expect(
        resolveWhatsAppHref({
          siteWhatsapp: null,
          propPhone: "628111222333",
          prefillText: "Halo",
        })
      ).toBe("https://wa.me/628111222333?text=Halo");

      expect(
        resolveInstagramHref({
          siteInstagram: "klinik_abadi",
          propHref: "https://instagram.com",
        })
      ).toBe("https://instagram.com/klinik_abadi");

      expect(
        resolveInstagramHref({
          siteInstagram: null,
          propHref: "#",
          fallbackHref: "https://instagram.com",
        })
      ).toBe("#");
    });
  });

  describe("2. Popup & Editor UI Components", () => {
    it("renders SocialMediaModal with WA/IG inputs, live destination preview links, and status banner", () => {
      const closedHtml = renderToString(
        React.createElement(SocialMediaModal, {
          site: {
            id: "site-1",
            title: "Klinik Hebat",
            slug: "klinik-hebat",
            status: "published",
          },
          open: false,
          onClose: () => {},
        })
      );
      expect(closedHtml).toBe("");

      const openHtml = renderToString(
        React.createElement(SocialMediaModal, {
          site: {
            id: "site-1",
            title: "Klinik Hebat",
            slug: "klinik-hebat",
            status: "published",
            socialWhatsapp: "081999888777",
            socialInstagram: "@klinik.hebat",
          },
          open: true,
          onClose: () => {},
          onOpenSeoSettings: () => {},
        })
      );

      expect(openHtml).toContain("Hubungkan Media Sosial");
      expect(openHtml).toContain("81999888777");
      expect(openHtml).toContain("klinik.hebat");
      expect(openHtml).toContain('href="https://wa.me/6281999888777"');
      expect(openHtml).toContain('href="https://instagram.com/klinik.hebat"');
      expect(openHtml).toContain("Buka SEO &amp; Pengaturan Lengkap");
    });

    it("omits standalone Media Sosial trigger from EditorHeader and EditorMobileMenu so it lives inside SEO modal", () => {
      const headerHtml = renderToString(
        React.createElement(EditorHeader, {
          title: "Situs Test",
          status: "published",
          saveStatus: "saved",
          isSeoIncomplete: false,
          onTitleChange: () => {},
          onManualSave: () => {},
          onOpenSeoModal: () => {},
          onOpenDeleteModal: () => {},
          onOpenPublishModal: () => {},
          onOpenUnpublishModal: () => {},
          onToggleMobileMore: () => {},
        })
      );
      expect(headerHtml).not.toContain("Media Sosial");
      expect(headerHtml).toContain("SEO");

      const mobileMenuHtml = renderToString(
        React.createElement(EditorMobileMenu, {
          open: true,
          status: "published",
          saveStatus: "saved",
          isSeoIncomplete: false,
          onClose: () => {},
          onManualSave: () => {},
          onOpenPublishModal: () => {},
          onOpenUnpublishModal: () => {},
          onOpenSeoModal: () => {},
          onOpenDeleteModal: () => {},
        })
      );
      expect(mobileMenuHtml).not.toContain("Media Sosial (WA &amp; IG)");
      expect(mobileMenuHtml).toContain("Pengaturan SEO");
    });

    it("surfaces Media Sosial button inside SiteSettingsModal SEO tab and renders social tab", () => {
      const seoTabHtml = renderToString(
        React.createElement(SiteSettingsModal, {
          site: {
            id: "site-1",
            title: "Cafe Lumiere",
            slug: "cafe-lumiere",
            status: "published",
            socialWhatsapp: "6281122334455",
            socialInstagram: "lumiere.jkt",
          },
          open: true,
          initialTab: "seo",
          onClose: () => {},
        })
      );
      expect(seoTabHtml).toContain("Media Sosial (WhatsApp &amp; Instagram)");
      expect(seoTabHtml).toContain("Media Sosial");
      expect(seoTabHtml).toContain("+6281122334455");
      expect(seoTabHtml).toContain("@lumiere.jkt");

      const settingsHtml = renderToString(
        React.createElement(SiteSettingsModal, {
          site: {
            id: "site-1",
            title: "Cafe Lumiere",
            slug: "cafe-lumiere",
            status: "published",
            socialWhatsapp: "6281122334455",
            socialInstagram: "lumiere.jkt",
          },
          open: true,
          initialTab: "social",
          onClose: () => {},
        })
      );

      expect(settingsHtml).toContain("81122334455");
      expect(settingsHtml).toContain("lumiere.jkt");
      expect(settingsHtml).toContain('href="https://wa.me/6281122334455"');
      expect(settingsHtml).toContain('href="https://instagram.com/lumiere.jkt"');
    });
  });

  describe("3. PUT /api/sites/:id Normalization & Published Cache Revalidation", () => {
    it("normalizes socialWhatsapp & socialInstagram and revalidates published slug cache", async () => {
      mockRequireSiteOwner.mockResolvedValue({
        authorized: true,
        user: { id: "user-1" },
        site: { id: "site-1", slug: "klinik-senyum", status: "published" },
      });
      mockSiteUpdate.mockResolvedValue({
        id: "site-1",
        slug: "klinik-senyum",
        status: "published",
        socialWhatsapp: "6281234567890",
        socialInstagram: "klinik.senyum",
      });

      const req = new Request("http://localhost/api/sites/site-1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          socialWhatsapp: "0812-3456-7890",
          socialInstagram: "https://www.instagram.com/@klinik.senyum/?utm_source=ig",
        }),
      });

      const res = await putSiteById(req as never, {
        params: Promise.resolve({ id: "site-1" }),
      });
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(mockSiteUpdate).toHaveBeenCalledWith({
        where: { id: "site-1" },
        data: {
          socialWhatsapp: "6281234567890",
          socialInstagram: "klinik.senyum",
        },
      });

      expect(mockRevalidateTag).toHaveBeenCalledWith("site:klinik-senyum", { expire: 0 });
      expect(mockRevalidateTag).toHaveBeenCalledWith("site-klinik-senyum", { expire: 0 });
      expect(mockRevalidatePath).toHaveBeenCalledWith("/klinik-senyum");
      expect(mockRevalidatePath).toHaveBeenCalledWith("/p/klinik-senyum");
    });

    it("allows clearing socialWhatsapp & socialInstagram to null", async () => {
      mockRequireSiteOwner.mockResolvedValue({
        authorized: true,
        user: { id: "user-1" },
        site: { id: "site-1", slug: "draft-site", status: "draft" },
      });
      mockSiteUpdate.mockResolvedValue({
        id: "site-1",
        slug: "draft-site",
        status: "draft",
        socialWhatsapp: null,
        socialInstagram: null,
      });

      const req = new Request("http://localhost/api/sites/site-1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          socialWhatsapp: null,
          socialInstagram: "",
        }),
      });

      const res = await putSiteById(req as never, {
        params: Promise.resolve({ id: "site-1" }),
      });

      expect(res.status).toBe(200);
      expect(mockSiteUpdate).toHaveBeenCalledWith({
        where: { id: "site-1" },
        data: {
          socialWhatsapp: null,
          socialInstagram: null,
        },
      });
      // Draft site does not trigger public cache revalidation
      expect(mockRevalidateTag).not.toHaveBeenCalled();
    });
  });

  describe("4. FloatingSocialButtons & Published Templates Redirect Behavior", () => {
    it("renders both WA & IG floating buttons on published pages without a template FloatingWhatsApp block", () => {
      const html = renderToString(
        React.createElement(FloatingSocialButtons, {
          socialWhatsapp: "085711223344",
          socialInstagram: "@toko.keren",
          hasFloatingWhatsAppBlock: false,
        })
      );

      expect(html).toContain('data-floating-social="true"');
      expect(html).toContain('data-has-template-wa="false"');
      expect(html).toContain('href="https://wa.me/6285711223344"');
      expect(html).toContain('href="https://instagram.com/toko.keren"');
      expect(html).toContain('target="_blank"');
    });

    it("prevents duplicate floating WA button when template has FloatingWhatsApp block while stacking IG cleanly above it", () => {
      const htmlBoth = renderToString(
        React.createElement(FloatingSocialButtons, {
          socialWhatsapp: "085711223344",
          socialInstagram: "toko.keren",
          hasFloatingWhatsAppBlock: true,
        })
      );
      expect(htmlBoth).toContain('data-has-template-wa="true"');
      expect(htmlBoth).toContain('href="https://instagram.com/toko.keren"');
      expect(htmlBoth).not.toContain('href="https://wa.me/6285711223344"');

      // When only WA is configured and template already has *_FloatingWhatsApp, no redundant widget renders
      const htmlWaOnly = renderToString(
        React.createElement(FloatingSocialButtons, {
          socialWhatsapp: "085711223344",
          socialInstagram: null,
          hasFloatingWhatsAppBlock: true,
        })
      );
      expect(htmlWaOnly).toBe("");
    });

    it("renders non-navigating preview buttons inside PuckIframeWrapper while keeping InstanPageMark", () => {
      const editorHtml = renderToString(
        React.createElement(
          PuckIframeWrapper,
          {
            layoutId: "petcare",
            showBrandingMark: true,
            socialWhatsapp: "0812999888777",
            socialInstagram: "petcare_id",
            hasFloatingWhatsAppBlock: false,
          },
          React.createElement("div", null, "Canvas")
        )
      );

      expect(editorHtml).toContain("Canvas");
      expect(editorHtml).toContain('data-floating-social="true"');
      expect(editorHtml).toContain("Pratinjau tombol WhatsApp");
      expect(editorHtml).toContain("Pratinjau tombol Instagram");
      expect(editorHtml).not.toContain('href="https://wa.me/6281299988777"');
      expect(editorHtml).toContain('data-instanpage-mark="true"');
    });

    it("PublicSlugPage SSR injects configured WA & IG into every published template so clicking WA/IG redirects straight to configured target", async () => {
      const layouts = [
        { businessTypeId: "klinik-hewan", layoutId: "petcare", expectTemplateWaBlock: false },
        { businessTypeId: "klinik-hewan", layoutId: "vetcare", expectTemplateWaBlock: false },
        { businessTypeId: "klinik-gigi", layoutId: "classic", expectTemplateWaBlock: false },
        { businessTypeId: "klinik-gigi", layoutId: "smilecare", expectTemplateWaBlock: true },
        { businessTypeId: "kuliner", layoutId: "lumiere", expectTemplateWaBlock: true },
        { businessTypeId: "fashion", layoutId: "mode", expectTemplateWaBlock: true },
        { businessTypeId: "ebook", layoutId: "readly", expectTemplateWaBlock: true },
        { businessTypeId: "webinar", layoutId: "webitalk", expectTemplateWaBlock: true },
      ];

      for (const item of layouts) {
        mockSiteFindUnique.mockResolvedValue({
          id: `site-${item.layoutId}`,
          userId: "user-1",
          title: `Site ${item.layoutId}`,
          slug: `slug-${item.layoutId}`,
          status: "published",
          suspendedReason: null,
          themeId: "emerald",
          layoutId: item.layoutId,
          themeOverrides: {},
          publishedData: buildInitialPuckData({
            businessTypeId: item.businessTypeId,
            layoutId: item.layoutId,
            themeId: "emerald",
            title: `Site ${item.layoutId}`,
          }),
          publishedAt: new Date(),
          updatedAt: new Date(),
          seoTitle: null,
          seoDescription: null,
          seoKeywords: null,
          seoOgImage: null,
          socialWhatsapp: "6287712345678",
          socialInstagram: "bisnis_sukses.id",
        });

        const pageEl = await PublicSlugPage({
          params: Promise.resolve({ slug: `slug-${item.layoutId}` }),
        });
        const html = renderToString(pageEl);

        expect(html).toContain("https://wa.me/6287712345678");
        expect(html).toContain("https://instagram.com/bisnis_sukses.id");
        expect(html).toContain(
          item.expectTemplateWaBlock
            ? 'data-has-template-wa="true"'
            : 'data-has-template-wa="false"'
        );
      }
    });

    it("Mode_Products, Mode_Navbar, Mode_PromoBanner, Mode_Hero, and Lumiere_Reservation rewrite default placeholders to site WA & IG", () => {
      const modeConfig = getConfig("mode");
      const lumiereConfig = getConfig("lumiere");

      const wrap = (el: React.ReactElement) =>
        renderToString(
          React.createElement(
            SiteSocialProvider,
            {
              socialWhatsapp: "6285500001111",
              socialInstagram: "mode.official",
            },
            el
          )
        );

      const modeNavbar = modeConfig.components.Mode_Navbar;
      const modeNavbarHtml = wrap(
        React.createElement(modeNavbar.render as RenderFn, {
          ...(modeNavbar.defaultProps || {}),
          id: "m-nav",
        })
      );
      expect(modeNavbarHtml).toContain("https://wa.me/6285500001111");

      const modeHero = modeConfig.components.Mode_Hero;
      const modeHeroHtml = wrap(
        React.createElement(modeHero.render as RenderFn, {
          ...(modeHero.defaultProps || {}),
          id: "m-hero",
        })
      );
      expect(modeHeroHtml).toContain('href="https://instagram.com/mode.official"');

      const modeProducts = modeConfig.components.Mode_Products;
      const modeProductsHtml = wrap(
        React.createElement(modeProducts.render as RenderFn, {
          ...(modeProducts.defaultProps || {}),
          id: "m-prod",
        })
      );
      expect(modeProductsHtml).toContain("https://wa.me/6285500001111?text=");

      const modePromo = modeConfig.components.Mode_PromoBanner;
      const modePromoHtml = wrap(
        React.createElement(modePromo.render as RenderFn, {
          ...(modePromo.defaultProps || {}),
          id: "m-promo",
        })
      );
      expect(modePromoHtml).toContain("https://wa.me/6285500001111");

      const lumiereRes = lumiereConfig.components.Lumiere_Reservation;
      const lumiereResHtml = wrap(
        React.createElement(lumiereRes.render as RenderFn, {
          ...(lumiereRes.defaultProps || {}),
          id: "l-res",
        })
      );
      expect(lumiereResHtml).toContain("https://wa.me/6285500001111?text=");
    });

    it("PuckRenderClient omits FloatingSocialButtons cleanly when both socialWhatsapp and socialInstagram are empty", () => {
      const emptyData: Data = {
        content: [],
        root: { props: { title: "No Social" } },
        zones: {},
      };
      const html = renderToString(
        React.createElement(PuckRenderClient, {
          data: emptyData,
          layoutId: "petcare",
          showBrandingMark: false,
          socialWhatsapp: null,
          socialInstagram: null,
        })
      );
      expect(html).not.toContain('data-floating-social="true"');
    });
  });
});
