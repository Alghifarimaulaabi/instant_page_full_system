import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.AUTH_URL || "https://instan.page";

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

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
