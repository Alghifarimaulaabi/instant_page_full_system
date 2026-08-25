import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

// Gunakan env var langsung, bukan headers() agar bisa di-render statis oleh Next.js.
// Di Vercel, set NEXT_PUBLIC_APP_URL=https://instan.page di environment variables.
//
// Catatan: sitemap ini hanya untuk domain utama platform (instan.page).
// Sitemap untuk custom domain atau subdomain individual dihandle secara dinamis
// lewat route handler terpisah jika diperlukan di masa mendatang.
const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.AUTH_URL ||
  "https://instan.page"
).replace(/\/$/, "");

export const dynamic = "force-dynamic"; // Prisma query butuh runtime, bukan static prerender

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const marketingRoutes = [
    { path: "", priority: 1.0, changeFreq: "daily" as const },
    { path: "/fitur", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/features", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/harga", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/pricing", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/tentang", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/about", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/faq", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/kontak", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/privacy-policy", priority: 0.5, changeFreq: "yearly" as const },
    { path: "/privacy", priority: 0.5, changeFreq: "yearly" as const },
    { path: "/terms-of-service", priority: 0.5, changeFreq: "yearly" as const },
    { path: "/term", priority: 0.5, changeFreq: "yearly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = marketingRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));

  try {
    const publishedSites = await prisma.site.findMany({
      where: { status: "published" },
      select: {
        slug: true,
        updatedAt: true,
        publishedAt: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    const siteEntries: MetadataRoute.Sitemap = (publishedSites || []).map((site) => ({
      url: `${BASE_URL}/${site.slug}`,
      lastModified: site.updatedAt || site.publishedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticEntries, ...siteEntries];
  } catch (error) {
    console.error("[Sitemap Error] Failed to generate platform sitemap:", error);
    return staticEntries;
  }
}
