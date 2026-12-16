import { describe, it, expect } from "vitest";
import { getConfig, getRootConfig, getDefaultColors } from "@/lib/puckeditor/config";
import { colorField } from "@/lib/puckeditor/fields";
import { parseFullHexColor, normalizeHex } from "@/components/Landing/editor/ColorPickerField";

describe("Editor Custom Color Palette & Font Controls", () => {
  it("getDefaultColors returns valid hex colors for each template layout", () => {
    const petcare = getDefaultColors("petcare");
    expect(petcare.primary).toBe("#8BA88E");
    expect(petcare.secondary).toBe("#CD8560");
    expect(petcare.background).toBe("#FAF8F5");
    expect(petcare.text).toBe("#2C2C2C");
    expect(petcare.bodyText).toBe("#666666");

    const classic = getDefaultColors("classic");
    expect(classic.primary).toBe("#DF9B2D");
    expect(classic.secondary).toBe("#3D2A24");
    expect(classic.background).toBe("#FAF7F2");
    expect(classic.text).toBe("#3D2A24");
    expect(classic.bodyText).toBe("#7E6E67");

    const klinikGigi = getDefaultColors("klinik-gigi");
    expect(klinikGigi.primary).toBe("#10B981");
    expect(klinikGigi.secondary).toBe("#065F46");
    expect(klinikGigi.background).toBe("#F0FDF4");
    expect(klinikGigi.text).toBe("#1F2937");
    expect(klinikGigi.bodyText).toBe("#6B7280");

    const vetcare = getDefaultColors("vetcare");
    expect(vetcare.primary).toBe("#E5983B");
    expect(vetcare.secondary).toBe("#2C1A0E");
    expect(vetcare.background).toBe("#FBF9F6");
    expect(vetcare.text).toBe("#1E120A");
    expect(vetcare.bodyText).toBe("#6B7280");

    const webitalk = getDefaultColors("webitalk");
    expect(webitalk.primary).toBe("#0B4FD8");
    expect(webitalk.secondary).toBe("#38BDF8");
    expect(webitalk.background).toBe("#FFFFFF");
    expect(webitalk.text).toBe("#0A1128");
    expect(webitalk.bodyText).toBe("#475569");

    const readly = getDefaultColors("readly");
    expect(readly.primary).toBe("#4F46E5");
    expect(readly.secondary).toBe("#6366F1");
    expect(readly.background).toBe("#FFFFFF");
    expect(readly.text).toBe("#0F172A");
    expect(readly.bodyText).toBe("#64748B");

    const smilecare = getDefaultColors("smilecare");
    expect(smilecare.primary).toBe("#00685F");
    expect(smilecare.secondary).toBe("#0D9488");
    expect(smilecare.background).toBe("#F8FAFC");
    expect(smilecare.text).toBe("#0F172A");
    expect(smilecare.bodyText).toBe("#475569");

    const lumiere = getDefaultColors("lumiere");
    expect(lumiere.primary).toBe("#C9A876");
    expect(lumiere.secondary).toBe("#E8DCC8");
    expect(lumiere.background).toBe("#0B1424");
    expect(lumiere.text).toBe("#F2EBDD");
    expect(lumiere.bodyText).toBe("#9CA3AF");

    const mode = getDefaultColors("mode");
    expect(mode.primary).toBe("#B38B6D");
    expect(mode.secondary).toBe("#1A1918");
    expect(mode.background).toBe("#F6F4F0");
    expect(mode.text).toBe("#1A1918");
    expect(mode.bodyText).toBe("#5C5854");

    const fallback = getDefaultColors(null);
    expect(fallback.primary).toBe("#8BA88E");
  });

  it("getRootConfig includes title, primaryColor, secondaryColor, bgColor, textColor, and bodyTextColor fields in order", () => {
    const root = getRootConfig("petcare")!;
    expect(root).toBeDefined();
    expect(root.fields).toBeDefined();

    const fields = root.fields as Record<string, { type?: string }>;
    const fieldKeys = Object.keys(fields);
    expect(fieldKeys).toEqual([
      "title",
      "primaryColor",
      "secondaryColor",
      "bgColor",
      "textColor",
      "bodyTextColor",
    ]);

    expect(fields.title.type).toBe("text");
    expect(fields.primaryColor.type).toBe("custom");
    expect(fields.secondaryColor.type).toBe("custom");
    expect(fields.bgColor.type).toBe("custom");
    expect(fields.textColor.type).toBe("custom");
    expect(fields.bodyTextColor.type).toBe("custom");

    expect(root.defaultProps).toEqual({
      title: "Instant Page",
      primaryColor: "#8BA88E",
      secondaryColor: "#CD8560",
      bgColor: "#FAF8F5",
      textColor: "#2C2C2C",
      bodyTextColor: "#666666",
    });
  });

  it("getConfig attaches root configuration to Puck config", () => {
    const config = getConfig("vetcare");
    expect(config.root).toBeDefined();
    const rootFields = config.root?.fields as Record<string, unknown> | undefined;
    expect(rootFields?.primaryColor).toBeDefined();
    expect(rootFields?.secondaryColor).toBeDefined();
    expect(rootFields?.bgColor).toBeDefined();
    expect(rootFields?.textColor).toBeDefined();
    expect(rootFields?.bodyTextColor).toBeDefined();
    const defaultProps = config.root?.defaultProps as Record<string, unknown> | undefined;
    expect(defaultProps?.primaryColor).toBe("#E5983B");
  });

  it("colorField helper creates custom field with proper metadata", () => {
    const field = colorField({
      label: "🎨 Test Primary",
      description: "Test description",
      defaultValue: "#10B981",
      category: "primary",
    }) as unknown as Record<string, unknown>;

    expect(field.type).toBe("custom");
    expect(field.label).toBe("🎨 Test Primary");
    expect(field.customType).toBe("color");
    expect(field.description).toBe("Test description");
    expect(field.defaultValue).toBe("#10B981");
    expect(field.category).toBe("primary");
  });

  describe("Custom hex typing & backspacing past 3 digits", () => {
    it("parseFullHexColor never auto-expands 3-digit intermediate input so users can delete all digits", () => {
      const sequenceAfterBackspace = ["#8BA88", "#8BA8", "#8BA", "#8B", "#8", "#", ""];
      for (const partial of sequenceAfterBackspace) {
        expect(parseFullHexColor(partial)).toBeNull();
      }
      expect(parseFullHexColor("8ba")).toBeNull();
    });

    it("parseFullHexColor commits complete 6-digit custom hex codes cleanly", () => {
      expect(parseFullHexColor("#1a2b3c")).toBe("#1A2B3C");
      expect(parseFullHexColor("ff5500")).toBe("#FF5500");
      expect(parseFullHexColor("#1234567")).toBeNull();
    });

    it("normalizeHex expands 3-digit shorthand only on blur/Enter commit", () => {
      expect(normalizeHex("#8ba")).toBe("#88BBAA");
      expect(normalizeHex("f0a")).toBe("#FF00AA");
      expect(normalizeHex("#1a2b3c")).toBe("#1A2B3C");
      expect(normalizeHex("#12")).toBeNull();
    });
  });
});
