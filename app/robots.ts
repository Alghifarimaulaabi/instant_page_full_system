import { MetadataRoute } from "next";

// Gunakan env var langsung, bukan headers() agar bisa di-render statis oleh Next.js.
// Di Vercel, set NEXT_PUBLIC_APP_URL=https://instan.page di environment variables.
const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.AUTH_URL ||
  "https://instan.page"
).replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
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
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
