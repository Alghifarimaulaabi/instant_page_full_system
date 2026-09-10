import { describe, it, expect } from "vitest";
import {
  generateCustomThemeCss,
  getCanonicalTheme,
  getThemeHref,
  getThemeWrapperClasses,
} from "@/lib/puckeditor/theme-utils";

describe("Custom Color & Theme System Tests", () => {
  describe("getCanonicalTheme & routing", () => {
    it("resolves canonical theme for all aliases", () => {
      expect(getCanonicalTheme("fashion")).toBe("mode");
      expect(getCanonicalTheme("mode")).toBe("mode");
      expect(getCanonicalTheme("anabul")).toBe("petcare");
      expect(getCanonicalTheme("petcare")).toBe("petcare");
      expect(getCanonicalTheme("webinar")).toBe("webitalk");
      expect(getCanonicalTheme("webitalk")).toBe("webitalk");
      expect(getCanonicalTheme("ebook")).toBe("readly");
      expect(getCanonicalTheme("readly")).toBe("readly");
      expect(getCanonicalTheme("classic")).toBe("classic");
      expect(getCanonicalTheme("vetcare")).toBe("vetcare");
      expect(getCanonicalTheme("smilecare")).toBe("smilecare");
      expect(getCanonicalTheme("lumiere")).toBe("lumiere");
      expect(getCanonicalTheme(null)).toBe("smilecare");
    });

    it("returns correct stylesheet path without 404s", () => {
      expect(getThemeHref("fashion")).toBe("/themes/mode-theme.css");
      expect(getThemeHref("anabul")).toBe("/themes/petcare-theme.css");
      expect(getThemeHref("webinar")).toBe("/themes/webitalk-theme.css");
      expect(getThemeHref("ebook")).toBe("/themes/readly-theme.css");
    });

    it("produces valid wrapper classes for both canonical and layout ID", () => {
      expect(getThemeWrapperClasses("webinar")).toBe("webitalk-theme webinar-theme");
      expect(getThemeWrapperClasses("fashion")).toBe("mode-theme fashion-theme");
      expect(getThemeWrapperClasses("webitalk")).toBe("webitalk-theme");
    });
  });

  describe("generateCustomThemeCss", () => {
    it("returns empty string when no overrides exist", () => {
      expect(generateCustomThemeCss(null)).toBe("");
      expect(generateCustomThemeCss({})).toBe("");
    });

    it("generates shared tokens and WebiTalk variables when primary color is provided", () => {
      const css = generateCustomThemeCss({ primaryColor: "#10B981" }, "webitalk");

      expect(css).toContain("--theme-primary: #10B981;");
      expect(css).toContain("--wb-primary: #10B981;");
      expect(css).toContain("--wb-hero-gradient:");
      expect(css).toContain(".webitalk-theme .text-blue-600");
      expect(css).toContain(".readly-theme .text-indigo-600");
    });

    it("generates Readly specific variables when primary color is provided", () => {
      const css = generateCustomThemeCss({ primaryColor: "#7C3AED" }, "readly");

      expect(css).toContain("--theme-primary: #7C3AED;");
      expect(css).toContain("--rd-primary: #7C3AED;");
      expect(css).toContain("--rd-lavender-text: #7C3AED;");
    });

    it("generates PetCare, Classic and VetCare tokens when primary color is provided", () => {
      const css = generateCustomThemeCss({ primary: "#FF5722" });

      expect(css).toContain("--primary-gold: #FF5722;");
      expect(css).toContain("--primary-orange: #FF5722;");
      expect(css).toContain("--color-sage: #FF5722;");
    });

    it("generates secondary tokens across templates", () => {
      const css = generateCustomThemeCss({ secondaryColor: "#EC4899" });

      expect(css).toContain("--theme-secondary: #EC4899;");
      expect(css).toContain("--wb-secondary: #EC4899;");
      expect(css).toContain("--wb-cyan: #EC4899;");
      expect(css).toContain("--rd-secondary: #EC4899;");
      expect(css).toContain("--dark-brown: #EC4899;");
      expect(css).toContain("--deep-espresso: #EC4899;");
    });

    it("generates background and surface tokens across templates", () => {
      const css = generateCustomThemeCss({ bgColor: "#FDFBF7" });

      expect(css).toContain("--theme-background: #FDFBF7;");
      expect(css).toContain("--theme-surface:");
      expect(css).toContain("--wb-bg: #FDFBF7;");
      expect(css).toContain("--rd-bg: #FDFBF7;");
      expect(css).toContain("--bg-cream: #FDFBF7;");
    });

    it("generates text, text-muted, and border tokens across templates", () => {
      const css = generateCustomThemeCss({ textColor: "#18181B" });

      expect(css).toContain("--theme-text: #18181B;");
      expect(css).toContain("--theme-text-muted:");
      expect(css).toContain("--theme-border:");
      expect(css).toContain("--wb-text: #18181B;");
      expect(css).toContain("--rd-text: #18181B;");
      expect(css).toContain("--dark-brown: #18181B;");
    });
  });
});
