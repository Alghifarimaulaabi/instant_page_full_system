import fs from "fs";
import path from "path";
import { describe, it, expect } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { config, getConfig } from "@/lib/puckeditor/config";
import { TEMPLATES } from "@/lib/domain/templates";
import { buildInitialPuckData } from "@/lib/domain/content-packs";
import { generateCustomThemeCss } from "@/lib/puckeditor/theme-utils";

describe("Puck Editor & Components Comprehensive Audit", () => {
  it("only exposes components belonging to the selected template", () => {
    const petcareConfig = getConfig("petcare");
    const vetcareConfig = getConfig("vetcare");
    const klinikGigiConfig = getConfig("classic");

    expect(petcareConfig.components.Vetcare_Navbar).toBeUndefined();
    expect(petcareConfig.components.KlinikGigiHero).toBeUndefined();
    expect(vetcareConfig.components.KlinikHewan_HeaderNav).toBeUndefined();
    expect(vetcareConfig.components.KlinikGigiHero).toBeUndefined();
    expect(klinikGigiConfig.components.KlinikHewan_HeaderNav).toBeUndefined();
    expect(klinikGigiConfig.components.Vetcare_Navbar).toBeUndefined();

    expect(petcareConfig.categories?.["kh-layout"]).toBeDefined();
    expect(vetcareConfig.categories?.["vc-layout"]).toBeDefined();
    expect(klinikGigiConfig.categories?.["kg-layout"]).toBeDefined();
  });

  it("Every template generates valid initial draftData and all section types exist in config", () => {
    for (const tpl of TEMPLATES) {
      const data = buildInitialPuckData({
        businessTypeId: tpl.businessTypeId || tpl.id,
        layoutId: tpl.layoutId || tpl.id,
        themeId: tpl.themeId || "emerald",
        title: `Test Site for ${tpl.name}`,
      });

      expect(data).toBeDefined();
      expect(Array.isArray(data.content)).toBe(true);
      expect(data.content.length).toBeGreaterThan(0);

      const templateConfig = getConfig(tpl.layoutId || tpl.id);

      for (const item of data.content) {
        const comp = templateConfig.components[item.type] || config.components[item.type];
        if (!comp) {
          throw new Error(
            `Template "${tpl.id}" (${tpl.name}) uses section "${item.type}" which is NOT defined in config.components!`
          );
        }
        expect(comp).toBeDefined();
        expect(typeof comp.render).toBe("function");
      }
    }
  });

  it("Every component in config.components renders without throwing errors (defaultProps)", () => {
    for (const [name, comp] of Object.entries(config.components)) {
      try {
        const props = {
          ...(comp.defaultProps || {}),
          id: `test-${name}-1`,
        };
        const element = React.createElement(comp.render as unknown as React.ComponentType<Record<string, unknown>>, props);
        const html = renderToString(element);
        expect(typeof html).toBe("string");
      } catch (err: unknown) {
        const error = err instanceof Error ? err : new Error(String(err));
        throw new Error(`Component "${name}" failed to render with defaultProps: ${error.message}\n${error.stack}`);
      }
    }
  });

  it("Every component in config.components renders without throwing errors (minimal/empty props)", () => {
    for (const [name, comp] of Object.entries(config.components)) {
      try {
        const props = {
          id: `test-${name}-empty`,
        };
        const element = React.createElement(comp.render as unknown as React.ComponentType<Record<string, unknown>>, props);
        const html = renderToString(element);
        expect(typeof html).toBe("string");
      } catch (err: unknown) {
        const error = err instanceof Error ? err : new Error(String(err));
        throw new Error(`Component "${name}" failed to render with empty props: ${error.message}\n${error.stack}`);
      }
    }
  });

  it("CTA banner buttons before footer preserve visible contrast against globals .text-white overrides", () => {
    const smilecareCta = getConfig("smilecare").components.Smilecare_CtaBanner;
    const readlyCta = getConfig("readly").components.Readly_FinalCta;
    const webitalkCta = getConfig("webitalk").components.Webitalk_FinalCta;

    const smilecareHtml = renderToString(
      React.createElement(smilecareCta.render as unknown as React.ComponentType<Record<string, unknown>>, {
        ...(smilecareCta.defaultProps || {}),
        id: "cta-smilecare",
      })
    );
    expect(smilecareHtml).toContain("sc-cta-btn-white");
    expect(smilecareHtml).toContain("color:var(--sc-primary, #00685f)");
    expect(smilecareHtml).not.toContain('class="sc-cta-box rounded-2xl p-8 sm:p-12 text-center text-white');

    const readlyHtml = renderToString(
      React.createElement(readlyCta.render as unknown as React.ComponentType<Record<string, unknown>>, {
        ...(readlyCta.defaultProps || {}),
        id: "cta-readly",
      })
    );
    expect(readlyHtml).toContain("rd-btn-white");
    expect(readlyHtml).toContain("color:#1E1B4B");

    const webitalkHtml = renderToString(
      React.createElement(webitalkCta.render as unknown as React.ComponentType<Record<string, unknown>>, {
        ...(webitalkCta.defaultProps || {}),
        id: "cta-webitalk",
      })
    );
    expect(webitalkHtml).toContain("wb-btn-primary");
    expect(webitalkHtml).toContain("color:var(--wb-primary, #0B4FD8)");

    const globalsCss = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");
    expect(globalsCss).toContain(".text-white *:not(.puck-site-render a):not(.puck-site-render a *)");

    const customCss = generateCustomThemeCss({ primary: "#E11D48" }, "smilecare");
    expect(customCss).toContain(".puck-site-render .sc-cta-box a.sc-cta-btn-white");
    expect(customCss).toContain("color: #E11D48 !important;");
  });
});
