/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";

const mockUseGetPuck = vi.fn();

vi.mock("@puckeditor/core", async () => {
  const actual = await vi.importActual<typeof import("@puckeditor/core")>("@puckeditor/core");
  return {
    ...actual,
    useGetPuck: () => mockUseGetPuck(),
    registerOverlayPortal: vi.fn(() => () => {}),
  };
});

import { InlineImage, updateContentItem, updateZones } from "@/lib/puckeditor/InlineImage";
import { EditorContextProvider } from "@/lib/puckeditor/EditorContext";
import { config, getConfig } from "@/lib/puckeditor/config";

describe("InlineImage data updaters & rendering", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseGetPuck.mockImplementation(() => {
      throw new Error("usePuckGet must be used inside <Puck>.");
    });
  });

  it("updateContentItem updates top-level image prop and nested array item prop cleanly", () => {
    const initialContent = [
      { type: "Mode_Hero", props: { id: "hero-1", imageUrl: "/old-hero.jpg" } },
      {
        type: "Mode_Products",
        props: {
          id: "prod-1",
          products: [
            { name: "Item A", imageUrl: "/old-a.jpg" },
            { name: "Item B", imageUrl: "/old-b.jpg" },
          ],
        },
      },
    ];

    const updatedHero = updateContentItem(initialContent, "hero-1", "imageUrl", "https://res.cloudinary.com/demo/hero.jpg");
    expect(updatedHero[0].props?.imageUrl).toBe("https://res.cloudinary.com/demo/hero.jpg");
    expect(updatedHero[1]).toBe(initialContent[1]);

    const updatedProduct = updateContentItem(
      initialContent,
      "prod-1",
      "imageUrl",
      "https://res.cloudinary.com/demo/item-b.jpg",
      "products",
      1
    );
    const products = (updatedProduct[1].props as any).products;
    expect(products[0].imageUrl).toBe("/old-a.jpg");
    expect(products[1].imageUrl).toBe("https://res.cloudinary.com/demo/item-b.jpg");
  });

  it("updateZones updates image inside nested Puck DropZone items", () => {
    const zones = {
      "col-1:slot": [
        { type: "Vetcare_FooterBar", props: { id: "footer-1", sideImageUrl: "/old.jpg" } },
      ],
    };

    const updated = updateZones(zones, "footer-1", "sideImageUrl", "https://res.cloudinary.com/demo/footer.jpg");
    expect(updated?.["col-1:slot"][0].props?.sideImageUrl).toBe(
      "https://res.cloudinary.com/demo/footer.jpg"
    );
  });

  it("renders plain <img> in public mode (outside <Puck>) and interactive overlay portal in editor mode", () => {
    // Public mode
    const publicHtml = renderToString(
      React.createElement(InlineImage, {
        id: "comp-1",
        propName: "imageUrl",
        src: "https://example.com/photo.jpg",
        alt: "Photo",
        className: "w-full h-48 object-cover",
      })
    );
    expect(publicHtml).toContain("<img");
    expect(publicHtml).not.toContain("inline-image-wrapper");
    expect(publicHtml).not.toContain('type="file"');

    // Editor mode
    mockUseGetPuck.mockReturnValue(() => ({
      dispatch: vi.fn(),
      getSelectorForId: vi.fn(),
      selectedItem: null,
    }));

    const editorHtml = renderToString(
      React.createElement(
        EditorContextProvider,
        { siteId: "site-1" },
        React.createElement(InlineImage, {
          id: "comp-1",
          propName: "imageUrl",
          src: "https://example.com/photo.jpg",
          alt: "Photo",
          className: "absolute inset-0 w-full h-full object-cover",
        })
      )
    );
    expect(editorHtml).toContain('data-puck-overlay-portal="true"');
    expect(editorHtml).toContain("inline-image-wrapper");
    expect(editorHtml).toContain('type="file"');
    expect(editorHtml).toContain("Ganti Gambar");
    // Respects explicit "absolute" class without overriding inline position to "relative"
    expect(editorHtml).not.toContain("position:relative");

    // Compact avatar mode avoids overflowing text label
    const avatarHtml = renderToString(
      React.createElement(
        EditorContextProvider,
        { siteId: "site-1" },
        React.createElement(InlineImage, {
          id: "comp-2",
          propName: "avatarUrl",
          src: "https://example.com/avatar.jpg",
          alt: "Avatar",
          className: "w-10 h-10 rounded-full object-cover",
        })
      )
    );
    expect(avatarHtml).toContain("inline-image-wrapper");
    expect(avatarHtml).not.toContain("Ganti Gambar");
  });

  it("all upgraded template image components render clickable InlineImage overlays in editor mode", () => {
    mockUseGetPuck.mockReturnValue(() => ({
      dispatch: vi.fn(),
      getSelectorForId: vi.fn(),
      selectedItem: null,
    }));

    const upgradedComponents: Array<{ layoutId?: string; compName: string }> = [
      { layoutId: "mode", compName: "Mode_Categories" },
      { layoutId: "mode", compName: "Mode_BrandStory" },
      { layoutId: "mode", compName: "Mode_Products" },
      { layoutId: "mode", compName: "Mode_Lookbook" },
      { layoutId: "smilecare", compName: "Smilecare_Gallery" },
      { layoutId: "smilecare", compName: "Smilecare_Doctors" },
      { layoutId: "smilecare", compName: "Smilecare_Testimonials" },
      { layoutId: "webitalk", compName: "Webitalk_Hero" },
      { layoutId: "webitalk", compName: "Webitalk_Speakers" },
      { layoutId: "webitalk", compName: "Webitalk_Testimonials" },
      { layoutId: "readly", compName: "Readly_Testimonials" },
      { layoutId: "vetcare", compName: "Vetcare_FooterBar" },
      { layoutId: "vetcare", compName: "Vetcare_AboutSection" },
      { layoutId: "petcare", compName: "KlinikHewan_AreasWeServe" },
      { layoutId: "petcare", compName: "KlinikHewan_ReviewsSection" },
      { compName: "WhySection" },
    ];

    for (const { layoutId, compName } of upgradedComponents) {
      const targetConfig = layoutId ? getConfig(layoutId) : config;
      const comp = targetConfig.components[compName];
      expect(comp, `Missing component ${compName} in ${layoutId || "default"} config`).toBeDefined();
      const html = renderToString(
        React.createElement(
          EditorContextProvider,
          { siteId: "site-1" },
          React.createElement(comp.render as any, {
            ...(comp.defaultProps || {}),
            id: `test-${compName}`,
          })
        )
      );
      expect(html, `${compName} should render InlineImage in editor mode`).toContain("inline-image-wrapper");
      expect(html, `${compName} should include file input in editor mode`).toContain('type="file"');
    }

    const readlyHero = getConfig("readly").components.Readly_Hero;
    expect(readlyHero, "Missing Readly_Hero in readly config").toBeDefined();
    const readlyHeroHtml = renderToString(
      React.createElement(
        EditorContextProvider,
        { siteId: "site-1" },
        React.createElement(readlyHero.render as any, {
          ...(readlyHero.defaultProps || {}),
          coverImageUrl: "https://example.com/custom-cover.jpg",
          id: "test-Readly_Hero",
        })
      )
    );
    expect(readlyHeroHtml).toContain("inline-image-wrapper");
    expect(readlyHeroHtml).toContain('type="file"');
  });
});
