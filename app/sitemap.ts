import { MetadataRoute } from "next";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let rawHost = "";
  let rawProto: string | null = null;

  try {
    const headersList = await headers();
    rawHost = headersList.get("x-forwarded-host") || headersList.get("host") || "";
    rawProto = headersList.get("x-forwarded-proto");
  } catch (err) {
    console.error("[Sitemap Error] Failed to read headers:", err);
  }

  const cleanHost = rawHost.split(":")[0].toLowerCase();
  const isLocal = cleanHost === "localhost" || cleanHost === "127.0.0.1";
  const proto = rawProto || (isLocal ? "http" : "https");
  const fallbackBase = (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.AUTH_URL ||
    "https://instan.page"
  ).replace(/\/$/, "");

  const baseUrl = rawHost ? `${proto}://${rawHost}` : fallbackBase;

  // 1. Skenario Custom Domain: Jika request datang dari domain kustom aktif
  if (
    cleanHost &&
    !isLocal &&
    cleanHost !== "instan.page" &&
    cleanHost !== "www.instan.page" &&
    !cleanHost.endsWith(".instan.page") &&
    !cleanHost.endsWith(".vercel.app")
  ) {
    try {
      const customDomainRecord = await prisma.customDomain.findFirst({
        where: { domain: cleanHost, status: "active" },
        include: {
          site: {
            select: {
              status: true,
              updatedAt: true,
              publishedAt: true,
            },
          },
        },
      });

      if (
        customDomainRecord?.site &&
        customDomainRecord.site.status === "published"
      ) {
        return [
          {
            url: `${proto}://${rawHost}`,
            lastModified:
              customDomainRecord.site.updatedAt ||
              customDomainRecord.site.publishedAt ||
              new Date(),
            changeFrequency: "weekly",
            priority: 1.0,
          },
        ];
      }

      // Domain kustom tidak aktif atau situs belum published
      return [];
    } catch (err) {
      console.error("[Sitemap Error] Failed to check custom domain:", err);
      return [];
    }
  }

  // 2. Skenario Subdomain: Jika request datang dari subdomain platform (e.g. [slug].instan.page)
  if (
    cleanHost &&
    cleanHost.endsWith(".instan.page") &&
    cleanHost !== "instan.page" &&
    cleanHost !== "www.instan.page"
  ) {
    const subdomain = cleanHost.replace(/\.instan\.page$/, "");
    try {
      const siteBySlug = await prisma.site.findFirst({
        where: { slug: subdomain, status: "published" },
        select: {
          updatedAt: true,
          publishedAt: true,
        },
      });

      if (siteBySlug) {
        return [
          {
            url: `${proto}://${rawHost}`,
            lastModified:
              siteBySlug.updatedAt || siteBySlug.publishedAt || new Date(),
            changeFrequency: "weekly",
            priority: 1.0,
          },
        ];
      }

      // Subdomain tidak terdaftar atau situs belum published
      return [];
    } catch (err) {
      console.error("[Sitemap Error] Failed to check subdomain site:", err);
      return [];
    }
  }

  // 3. Skenario Domain Utama Platform: Marketing routes + semua published websites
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
      orderBy: { updatedAt: "desc" },
    });

    const siteEntries: MetadataRoute.Sitemap = (publishedSites || []).map((site) => ({
      url: `${baseUrl}/${site.slug}`,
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
