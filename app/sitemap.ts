import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.AUTH_URL || "https://instan.page";

  const marketingRoutes = [
    "",
    "/fitur",
    "/harga",
    "/tentang",
    "/faq",
    "/kontak",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const staticEntries: MetadataRoute.Sitemap = marketingRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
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
