import { describe, it, expect, vi, beforeEach } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

// Mock next/headers
let mockHeaders = new Map<string, string>();

vi.mock("next/headers", () => ({
  headers: async () => ({
    get: (key: string) => mockHeaders.get(key.toLowerCase()) || null,
  }),
}));

// Mock Prisma
const mockFindMany = vi.fn();
const mockSiteFindFirst = vi.fn();
const mockCustomDomainFindFirst = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findMany: (...args: unknown[]) => mockFindMany(...args),
      findFirst: (...args: unknown[]) => mockSiteFindFirst(...args),
    },
    customDomain: {
      findFirst: (...args: unknown[]) => mockCustomDomainFindFirst(...args),
    },
  },
}));

describe("SEO Dynamic Generation: robots.txt", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHeaders = new Map();
  });

  it("menghasilkan robots.txt untuk domain utama instan.page", async () => {
    mockHeaders.set("host", "instan.page");
    mockHeaders.set("x-forwarded-proto", "https");

    const result = await robots();

    expect(result.sitemap).toBe("https://instan.page/sitemap.xml");
    expect(result.rules).toBeDefined();

    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const wildcardRule = rules.find((r) => r.userAgent === "*");

    expect(wildcardRule).toBeDefined();
    expect(wildcardRule?.allow).toBe("/");
    expect(wildcardRule?.disallow).toEqual(
      expect.arrayContaining(["/api/", "/admin/", "/dashboard/", "/editor/", "/_next/"])
    );
  });

  it("menghasilkan robots.txt dinamis untuk custom domain", async () => {
    mockHeaders.set("host", "bisnissaya.com");
    mockHeaders.set("x-forwarded-proto", "https");

    const result = await robots();

    expect(result.sitemap).toBe("https://bisnissaya.com/sitemap.xml");
  });

  it("menghasilkan robots.txt dinamis untuk environment localhost", async () => {
    mockHeaders.set("host", "localhost:3000");

    const result = await robots();

    expect(result.sitemap).toBe("http://localhost:3000/sitemap.xml");
  });
});

describe("SEO Dynamic Generation: sitemap.xml", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHeaders = new Map();
  });

  it("menghasilkan sitemap domain utama berisi marketing routes dan hanya situs berstatus published", async () => {
    mockHeaders.set("host", "instan.page");
    mockHeaders.set("x-forwarded-proto", "https");

    mockFindMany.mockResolvedValueOnce([
      {
        slug: "klinik-gigi-sehat",
        updatedAt: new Date("2026-08-15T00:00:00Z"),
        publishedAt: new Date("2026-08-10T00:00:00Z"),
      },
      {
        slug: "kafe-kopi-senja",
        updatedAt: new Date("2026-08-18T00:00:00Z"),
        publishedAt: new Date("2026-08-12T00:00:00Z"),
      },
    ]);

    const result = await sitemap();

    // Pastikan query ke prisma hanya mengambil status published
    expect(mockFindMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { status: "published" },
      })
    );

    // Memuat marketing routes
    expect(result.some((entry) => entry.url === "https://instan.page")).toBe(true);
    expect(result.some((entry) => entry.url === "https://instan.page/fitur")).toBe(true);
    expect(result.some((entry) => entry.url === "https://instan.page/harga")).toBe(true);

    // Memuat website pengguna yang published
    expect(result.some((entry) => entry.url === "https://instan.page/klinik-gigi-sehat")).toBe(true);
    expect(result.some((entry) => entry.url === "https://instan.page/kafe-kopi-senja")).toBe(true);

    // Memastikan tidak memuat rute internal
    expect(result.some((entry) => entry.url.includes("/api"))).toBe(false);
    expect(result.some((entry) => entry.url.includes("/admin"))).toBe(false);
    expect(result.some((entry) => entry.url.includes("/dashboard"))).toBe(false);
    expect(result.some((entry) => entry.url.includes("/editor"))).toBe(false);
  });

  it("menghasilkan sitemap khusus untuk custom domain yang aktif", async () => {
    mockHeaders.set("host", "tokokue-enak.id");
    mockHeaders.set("x-forwarded-proto", "https");

    mockCustomDomainFindFirst.mockResolvedValueOnce({
      domain: "tokokue-enak.id",
      status: "active",
      site: {
        status: "published",
        updatedAt: new Date("2026-08-19T00:00:00Z"),
        publishedAt: new Date("2026-08-01T00:00:00Z"),
      },
    });

    const result = await sitemap();

    expect(result).toHaveLength(1);
    expect(result[0].url).toBe("https://tokokue-enak.id");
    expect(result[0].priority).toBe(1.0);
    // Tidak membocorkan rute marketing atau situs lain
    expect(result.some((entry) => entry.url.includes("instan.page"))).toBe(false);
  });

  it("menghasilkan sitemap khusus untuk subdomain platform", async () => {
    mockHeaders.set("host", "bengkel-jaya.instan.page");
    mockHeaders.set("x-forwarded-proto", "https");

    mockSiteFindFirst.mockResolvedValueOnce({
      slug: "bengkel-jaya",
      status: "published",
      updatedAt: new Date("2026-08-19T00:00:00Z"),
      publishedAt: new Date("2026-08-01T00:00:00Z"),
    });

    const result = await sitemap();

    expect(result).toHaveLength(1);
    expect(result[0].url).toBe("https://bengkel-jaya.instan.page");
    expect(result[0].priority).toBe(1.0);
  });

  it("menghasilkan sitemap kosong untuk custom domain yang belum aktif atau situs belum published", async () => {
    mockHeaders.set("host", "domain-pending.com");
    mockHeaders.set("x-forwarded-proto", "https");

    mockCustomDomainFindFirst.mockResolvedValueOnce({
      domain: "domain-pending.com",
      status: "pending",
      site: {
        status: "draft",
        updatedAt: new Date(),
        publishedAt: null,
      },
    });

    const result = await sitemap();

    expect(result).toEqual([]);
  });

  it("menghasilkan sitemap kosong untuk subdomain yang situsnya belum published", async () => {
    mockHeaders.set("host", "draft-site.instan.page");
    mockHeaders.set("x-forwarded-proto", "https");

    mockSiteFindFirst.mockResolvedValueOnce(null);

    const result = await sitemap();

    expect(result).toEqual([]);
  });

  it("fallback ke marketing routes jika database error saat query domain utama", async () => {
    mockHeaders.set("host", "instan.page");
    mockFindMany.mockRejectedValueOnce(new Error("Database connection lost"));

    const result = await sitemap();

    expect(result.length).toBeGreaterThan(0);
    expect(result.some((entry) => entry.url.includes("/fitur"))).toBe(true);
  });
});
