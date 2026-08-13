import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || "https://instan.page";

  const marketingRoutes = [
    { path: "", priority: 1.0, changeFreq: "daily" as const },
    { path: "/fitur", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/harga", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/tentang", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/faq", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/kontak", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/privacy-policy", priority: 0.5, changeFreq: "yearly" as const },
    { path: "/terms-of-service", priority: 0.5, changeFreq: "yearly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = marketingRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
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
    });

    const siteEntries: MetadataRoute.Sitemap = publishedSites.map((site) => ({
      url: `${baseUrl}/${site.slug}`,
      lastModified: site.updatedAt || site.publishedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticEntries, ...siteEntries];
  } catch (error) {
    console.error("[Sitemap Error] Failed to generate sitemap:", error);
    return staticEntries;
  }
}
