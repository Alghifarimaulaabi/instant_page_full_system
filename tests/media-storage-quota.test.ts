/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { checkStorageQuota, PLAN_CONFIGS } from "@/lib/domain/plans";

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: vi.fn(),
    },
    site: {
      findMany: vi.fn(),
    },
    media: {
      aggregate: vi.fn(),
      create: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/prisma";

describe("Media Storage Quota Enforcement & Testing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("memiliki batasan kuota storage yang sesuai pada 4 paket resmi", () => {
    expect(PLAN_CONFIGS.free.maxMediaStorageMb).toBe(25);
    expect(PLAN_CONFIGS.starter.maxMediaStorageMb).toBe(100);
    expect(PLAN_CONFIGS.growth.maxMediaStorageMb).toBe(500);
    expect(PLAN_CONFIGS.pro.maxMediaStorageMb).toBe(2000);
    expect((PLAN_CONFIGS as any).enterprise).toBeUndefined();
  });

  it("checkStorageQuota menolak upload jika user belum memiliki paket langganan aktif", async () => {
    (prisma.subscription.findFirst as any).mockResolvedValue(null);

    const result = await checkStorageQuota("user-no-sub", 1024 * 1024);
    expect(result.allowed).toBe(false);
    expect(result.limitMb).toBe(0);
  });

  it("checkStorageQuota mengizinkan upload jika total penggunaan masih di bawah kuota paket (contoh paket Starter 100MB)", async () => {
    (prisma.subscription.findFirst as any).mockResolvedValue({
      id: "sub-1",
      userId: "user-starter",
      plan: "starter",
      status: "active",
      currentPeriodEnd: new Date(Date.now() + 86400000),
    });

    (prisma.site.findMany as any).mockResolvedValue([{ id: "site-1" }]);
    // Penggunaan saat ini: 10 MB (10 * 1024 * 1024 bytes)
    (prisma.media.aggregate as any).mockResolvedValue({
      _sum: { size: 10 * 1024 * 1024 },
    });

    // Upload file baru sebesar 2 MB
    const result = await checkStorageQuota("user-starter", 2 * 1024 * 1024);
    expect(result.allowed).toBe(true);
    expect(result.usedMb).toBe(10);
    expect(result.limitMb).toBe(100);
  });

  it("checkStorageQuota memblokir upload jika file baru akan melebihi kuota paket (contoh paket Free 25MB)", async () => {
    (prisma.subscription.findFirst as any).mockResolvedValue({
      id: "sub-free",
      userId: "user-free",
      plan: "free",
      status: "active",
      currentPeriodEnd: null,
    });

    (prisma.site.findMany as any).mockResolvedValue([{ id: "site-free" }]);
    // Penggunaan saat ini: 24 MB
    (prisma.media.aggregate as any).mockResolvedValue({
      _sum: { size: 24 * 1024 * 1024 },
    });

    // Coba upload file 2 MB (total menjadi 26 MB > limit 25 MB)
    const result = await checkStorageQuota("user-free", 2 * 1024 * 1024);
    expect(result.allowed).toBe(false);
    expect(result.limitMb).toBe(25);
  });
});

