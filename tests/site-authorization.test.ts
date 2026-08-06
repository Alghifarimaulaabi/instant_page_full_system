import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

let userA: { id: string };
let userB: { id: string };
let siteA: { id: string };

beforeAll(async () => {
  userA = await prisma.user.create({ data: { email: `a-${Date.now()}@test.com`, passwordHash: "x" } });
  userB = await prisma.user.create({ data: { email: `b-${Date.now()}@test.com`, passwordHash: "x" } });
  siteA = await prisma.site.create({
    data: {
      userId: userA.id,
      title: "Klinik A",
      slug: `klinik-a-${Date.now()}`,
      businessTypeId: "klinik-gigi",
      layoutId: "classic",
      themeId: "default",
      draftData: {},
    },
  });
});

afterAll(async () => {
  await prisma.site.deleteMany({ where: { userId: userA.id } });
  await prisma.user.deleteMany({ where: { id: { in: [userA.id, userB.id] } } });
  await prisma.$disconnect();
});

describe("Site ownership authorization", () => {
  it("User B tidak bisa GET situs milik User A -> 404", async () => {
    vi.doMock("@/auth", () => ({ auth: async () => ({ user: { id: userB.id } }) }));
    const { GET } = await import("@/app/api/sites/[id]/route");
    const res = await GET(new NextRequest("http://localhost/api/sites/" + siteA.id), { params: Promise.resolve({ id: siteA.id }) });
    expect(res.status).toBe(404);
    vi.resetModules();
  });

  it("User A pemilik asli bisa GET situsnya sendiri -> 200", async () => {
    vi.doMock("@/auth", () => ({ auth: async () => ({ user: { id: userA.id } }) }));
    const { GET } = await import("@/app/api/sites/[id]/route");
    const res = await GET(new NextRequest("http://localhost/api/sites/" + siteA.id), { params: Promise.resolve({ id: siteA.id }) });
    expect(res.status).toBe(200);
    vi.resetModules();
  });

  it("Tanpa sesi ke GET /api/sites -> 401", async () => {
    vi.doMock("@/auth", () => ({ auth: async () => null }));
    const { GET } = await import("@/app/api/sites/route");
    const res = await GET();
    expect(res.status).toBe(401);
    vi.resetModules();
  });

  it("User B tidak bisa DELETE media milik situs User A -> 404", async () => {
    const media = await prisma.media.create({
      data: { siteId: siteA.id, filename: "test.png", originalName: "test.png", url: "http://x/test.png", mimeType: "image/png", size: 100 },
    });
    vi.doMock("@/auth", () => ({ auth: async () => ({ user: { id: userB.id } }) }));
    const { DELETE } = await import("@/app/api/media/[id]/route");
    const res = await DELETE(new Request("http://localhost/api/media/" + media.id), { params: Promise.resolve({ id: media.id }) });
    expect(res.status).toBe(404);
    vi.resetModules();
  });
});
