import { describe, it, expect } from "vitest";
import { getRecommendedTemplates, TEMPLATES, getTemplateById } from "@/lib/domain/templates";

describe("Wizard & Template Recommendation Engine", () => {
  it("harus merekomendasikan template klinik & webinar ketika kelas + booking dipilih", () => {
    const { templates, bestMatchId } = getRecommendedTemplates("kelas", "booking");
    expect(templates.length).toBeGreaterThan(0);
    expect(bestMatchId).toBe("klinik-gigi");
    const topTemplate = templates[0];
    expect(topTemplate.id).toBe("klinik-gigi");
  });

  it("harus merekomendasikan template ebook ketika produk + sales dipilih", () => {
    const { templates, bestMatchId } = getRecommendedTemplates("produk", "sales");
    expect(templates.length).toBeGreaterThan(0);
    expect(bestMatchId).toBe("ebook-sales");
  });

  it("harus merekomendasikan template event festival ketika event + ticketing dipilih", () => {
    const { templates, bestMatchId } = getRecommendedTemplates("event", "ticketing");
    expect(templates.length).toBeGreaterThan(0);
    expect(bestMatchId).toBe("event-festival");
  });

  it("getTemplateById dapat mengidentifikasi template berdasarkan id atau businessTypeId", () => {
    const tpl = getTemplateById("taste-table");
    expect(tpl).toBeDefined();
    expect(tpl?.name).toBe("Taste & Table");

    const tplByNiche = getTemplateById("kuliner");
    expect(tplByNiche).toBeDefined();
    expect(tplByNiche?.businessTypeId).toBe("kuliner");
  });
});
