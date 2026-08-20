import { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  let baseUrl = "https://instan.page";

  try {
    const headersList = await headers();
    const rawHost = headersList.get("x-forwarded-host") || headersList.get("host");
    const rawProto = headersList.get("x-forwarded-proto");

    if (rawHost) {
      const isLocal = rawHost.startsWith("localhost") || rawHost.startsWith("127.0.0.1");
      const proto = rawProto || (isLocal ? "http" : "https");
      baseUrl = `${proto}://${rawHost}`;
    } else {
      baseUrl = (
        process.env.NEXT_PUBLIC_APP_URL ||
        process.env.AUTH_URL ||
        "https://instan.page"
      ).replace(/\/$/, "");
    }
  } catch (error) {
    console.error("[Robots Error] Failed to resolve headers:", error);
    baseUrl = (
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.AUTH_URL ||
      "https://instan.page"
    ).replace(/\/$/, "");
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/dashboard/", "/editor/", "/_next/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/dashboard/", "/editor/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
