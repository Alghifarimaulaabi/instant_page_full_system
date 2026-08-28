import { describe, it, expect } from "vitest";
import { getConfig, getRootConfig, getDefaultColors } from "@/lib/puckeditor/config";
import { colorField } from "@/lib/puckeditor/fields";

describe("Editor Custom Color Palette & Font Controls", () => {
  it("getDefaultColors returns valid hex colors for each template layout", () => {
    const petcare = getDefaultColors("petcare");
    expect(petcare.primary).toBe("#8BA88E");
    expect(petcare.secondary).toBe("#CD8560");
    expect(petcare.background).toBe("#FAF8F5");
    expect(petcare.text).toBe("#2C2C2C");

    const classic = getDefaultColors("classic");
    expect(classic.primary).toBe("#DF9B2D");
    expect(classic.secondary).toBe("#F9EED9");
    expect(classic.background).toBe("#FAF7F2");
    expect(classic.text).toBe("#3D2A24");

    const vetcare = getDefaultColors("vetcare");
    expect(vetcare.primary).toBe("#E5983B");
    expect(vetcare.secondary).toBe("#F7AE52");
    expect(vetcare.background).toBe("#F5F5F5");
    expect(vetcare.text).toBe("#111111");

    const fallback = getDefaultColors(null);
    expect(fallback.primary).toBe("#8BA88E");
  });

  it("getRootConfig includes title, primaryColor, secondaryColor, bgColor, and textColor fields in order", () => {
    const root = getRootConfig("petcare")!;
    expect(root).toBeDefined();
    expect(root.fields).toBeDefined();

    const fields = root.fields as Record<string, any>;
    const fieldKeys = Object.keys(fields);
    expect(fieldKeys).toEqual([
      "title",
      "primaryColor",
      "secondaryColor",
      "bgColor",
      "textColor",
    ]);

    expect(fields.title.type).toBe("text");
    expect(fields.primaryColor.type).toBe("custom");
    expect(fields.secondaryColor.type).toBe("custom");
    expect(fields.bgColor.type).toBe("custom");
    expect(fields.textColor.type).toBe("custom");

    expect(root.defaultProps).toEqual({
      title: "Instant Page",
      primaryColor: "#8BA88E",
      secondaryColor: "#CD8560",
      bgColor: "#FAF8F5",
      textColor: "#2C2C2C",
    });
  });

  it("getConfig attaches root configuration to Puck config", () => {
    const config = getConfig("vetcare");
    expect(config.root).toBeDefined();
    const rootFields = config.root?.fields as Record<string, any> | undefined;
    expect(rootFields?.primaryColor).toBeDefined();
    expect(rootFields?.secondaryColor).toBeDefined();
    expect(rootFields?.bgColor).toBeDefined();
    expect(rootFields?.textColor).toBeDefined();
    const defaultProps = config.root?.defaultProps as Record<string, any> | undefined;
    expect(defaultProps?.primaryColor).toBe("#E5983B");
  });

  it("colorField helper creates custom field with proper metadata", () => {
    const field = colorField({
      label: "🎨 Test Primary",
      description: "Test description",
      defaultValue: "#10B981",
      category: "primary",
    }) as any;

    expect(field.type).toBe("custom");
    expect(field.label).toBe("🎨 Test Primary");
    expect(field.customType).toBe("color");
    expect(field.description).toBe("Test description");
    expect(field.defaultValue).toBe("#10B981");
    expect(field.category).toBe("primary");
  });
});
