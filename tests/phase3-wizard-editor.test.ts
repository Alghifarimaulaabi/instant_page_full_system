import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { prisma } from "@/lib/prisma";

let testUser: { id: string };
let createdSiteId: string;

beforeAll(async () => {
  testUser = await prisma.user.create({
    data: {
      email: `p3user-${Date.now()}@test.com`,
      passwordHash: "hashedpassword",
    },
  });
});

afterAll(async () => {
  if (testUser) {
    await prisma.site.deleteMany({ where: { userId: testUser.id } });
    await prisma.user.delete({ where: { id: testUser.id } });
  }
  await prisma.$disconnect();
});

describe("Phase 3 — Wizard & Editor DB Integration", () => {
  it("3.1 Wizard membuat Site via POST /api/sites (DB terintegrasi & initial draftData)", async () => {
    vi.doMock("@/auth", () => ({
      auth: async () => ({ user: { id: testUser.id } }),
    }));

    const { POST: createSiteHandler } = await import("@/app/api/sites/route");

    const req = new Request("http://localhost/api/sites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Klinik Pet Care Phase 3",
        businessTypeId: "klinik-hewan",
        layoutId: "classic",
        themeId: "forest",
      }),
    });

    const res = await createSiteHandler(req as unknown as Parameters<typeof createSiteHandler>[0]);
    expect(res.status).toBe(201);

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data.id).toBeDefined();
    expect(json.data.slug).toContain("klinik-pet-care-phase-3");

    createdSiteId = json.data.id;

    // Verify initial draftData in database
    const siteInDb = await prisma.site.findUnique({ where: { id: createdSiteId } });
    expect(siteInDb).not.toBeNull();
    expect(siteInDb?.title).toBe("Klinik Pet Care Phase 3");

    const draftData = siteInDb?.draftData as { content: Array<{ type: string; props?: Record<string, unknown> }> };
    expect(draftData).toBeDefined();
    expect(Array.isArray(draftData.content)).toBe(true);
    expect(draftData.content.length).toBeGreaterThan(0);
    expect(draftData.content[0].type).toBe("Header");

    vi.resetModules();
  });

  it("3.2 Editor memuat detail site & draftData via GET /api/sites/:id", async () => {
    vi.doMock("@/auth", () => ({
      auth: async () => ({ user: { id: testUser.id } }),
    }));

    const { GET: getSiteHandler } = await import("@/app/api/sites/[id]/route");

    const req = new Request(`http://localhost/api/sites/${createdSiteId}`);
    const res = await getSiteHandler(req as unknown as Parameters<typeof getSiteHandler>[0], {
      params: Promise.resolve({ id: createdSiteId }),
    });

    expect(res.status).toBe(200);

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data.id).toBe(createdSiteId);
    expect(json.data.draftData).toBeDefined();

    vi.resetModules();
  });

  it("3.2 & 3.4 Editor autosave debounced via PUT /api/sites/:id", async () => {
    vi.doMock("@/auth", () => ({
      auth: async () => ({ user: { id: testUser.id } }),
    }));

    const { PUT: updateSiteHandler } = await import("@/app/api/sites/[id]/route");

    const updatedDraftData = {
      content: [
        { type: "Header", props: { id: "header-1" } },
        { type: "HeroSection", props: { title: "Updated Hero Title", id: "hero-1" } },
        { type: "CTASection", props: { buttonText: "Hubungi Kami", id: "cta-1" } },
      ],
      root: { props: { title: "Klinik Pet Care Updated" } },
    };

    const req = new Request(`http://localhost/api/sites/${createdSiteId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Klinik Pet Care Updated",
        draftData: updatedDraftData,
      }),
    });

    const res = await updateSiteHandler(req as unknown as Parameters<typeof updateSiteHandler>[0], {
      params: Promise.resolve({ id: createdSiteId }),
    });

    expect(res.status).toBe(200);

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data.title).toBe("Klinik Pet Care Updated");

    // Verify persistence in PostgreSQL
    const siteInDb = await prisma.site.findUnique({ where: { id: createdSiteId } });
    expect(siteInDb?.title).toBe("Klinik Pet Care Updated");
    const persistedDraft = siteInDb?.draftData as { content: Array<{ type: string; props: Record<string, unknown> }> };
    expect(persistedDraft.content.length).toBe(3);
    expect(persistedDraft.content[1].props.title).toBe("Updated Hero Title");

    vi.resetModules();
  });
});
