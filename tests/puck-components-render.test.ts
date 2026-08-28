import { describe, it, expect } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { config, getConfig } from "@/lib/puckeditor/config";
import { TEMPLATES } from "@/lib/domain/templates";
import { buildInitialPuckData } from "@/lib/domain/content-packs";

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
        const element = React.createElement(comp.render as any, props);
        const html = renderToString(element);
        expect(typeof html).toBe("string");
      } catch (err: any) {
        throw new Error(`Component "${name}" failed to render with defaultProps: ${err.message}\n${err.stack}`);
      }
    }
  });

  it("Every component in config.components renders without throwing errors (minimal/empty props)", () => {
    for (const [name, comp] of Object.entries(config.components)) {
      try {
        const props = {
          id: `test-${name}-empty`,
        };
        const element = React.createElement(comp.render as any, props);
        const html = renderToString(element);
        expect(typeof html).toBe("string");
      } catch (err: any) {
        throw new Error(`Component "${name}" failed to render with empty props: ${err.message}\n${err.stack}`);
      }
    }
  });
});
