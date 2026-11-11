import createIntlMiddleware from "next-intl/middleware";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

// Daftar host internal yang tidak perlu dilakukan domain lookup
const INTERNAL_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "instan.page",
  "www.instan.page",
]);

function isInternalHost(hostname: string): boolean {
  const cleanHost = hostname.split(":")[0].toLowerCase();
  return (
    INTERNAL_HOSTS.has(cleanHost) ||
    cleanHost.endsWith(".instan.page") ||
    cleanHost.endsWith(".vercel.app")
  );
}

// next-intl middleware untuk locale routing
const intlMiddleware = createIntlMiddleware(routing);

// Root paths yang dikelola oleh next-intl (auth & marketing)
const INTL_ROOT_PATHS = new Set([
  "login",
  "register",
  "forgot-password",
  "reset-password",
  "verify-email",
  "about",
  "tentang",
  "contact",
  "kontak",
  "faq",
  "features",
  "fitur",
  "pricing",
  "harga",
  "privacy",
  "privacy-policy",
  "term",
  "terms-of-service",
]);

// Halaman auth yang hanya boleh diakses saat belum login
const AUTH_GUEST_ONLY_PATHS = new Set([
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
]);

export default auth(async (req) => {
  const isLoggedIn = !!req.auth?.user;
  const { pathname } = req.nextUrl;
  const hostname = req.headers.get("host") || "";
  const cleanHost = hostname.split(":")[0].toLowerCase();

  // =================================================================
  // 1. Custom Domain Rewrite — jika host bukan internal, cek apakah
  //    ada CustomDomain aktif yang terkait, lalu rewrite ke /p/[slug].
  // =================================================================
  if (!isInternalHost(hostname) && pathname === "/") {
    try {
      const resolveUrl = new URL("/api/domains/resolve", req.nextUrl.origin);
      resolveUrl.searchParams.set("domain", cleanHost);

      const resolveRes = await fetch(resolveUrl.toString(), {
        headers: { "x-internal-secret": process.env.INTERNAL_API_SECRET || "dev-secret" },
      });

      if (resolveRes.ok) {
        const data = await resolveRes.json();
        if (data?.data?.slug) {
          const rewriteUrl = req.nextUrl.clone();
          rewriteUrl.pathname = `/p/${data.data.slug}`;
          return NextResponse.rewrite(rewriteUrl);
        }
      }
    } catch (err) {
      console.error("Custom domain rewrite error:", err);
    }
  }

  // =================================================================
  // 2. Auth Guard & Shell Route Normalization
  // =================================================================
  const pathnameWithoutLocale = pathname.replace(/^\/(id|en)/, "") || "/";
  const normalizedAuthPath = pathnameWithoutLocale.replace(/\/+$/, "") || "/";

  // User yang sudah login tidak dapat mengakses halaman login/register/forgot/reset lagi
  if (isLoggedIn && AUTH_GUEST_ONLY_PATHS.has(normalizedAuthPath)) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
  }

  const isProtected =
    pathnameWithoutLocale.startsWith("/dashboard") ||
    pathnameWithoutLocale.startsWith("/editor") ||
    pathnameWithoutLocale.startsWith("/admin") ||
    pathnameWithoutLocale.startsWith("/pages") ||
    pathnameWithoutLocale.startsWith("/profile") ||
    pathnameWithoutLocale.startsWith("/templates") ||
    pathnameWithoutLocale.startsWith("/choose-plan");

  const isShellRoute = isProtected || pathnameWithoutLocale.startsWith("/wizard");

  // Jika halaman protected/dashboard/wizard diakses dengan prefix bahasa (e.g. /en/wizard),
  // redirect langsung ke path bersih tanpa locale (e.g. /wizard)
  if ((pathname.startsWith("/id/") || pathname.startsWith("/en/")) && isShellRoute) {
    const cleanUrl = req.nextUrl.clone();
    cleanUrl.pathname = pathnameWithoutLocale;
    return NextResponse.redirect(cleanUrl);
  }

  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathnameWithoutLocale);
    return NextResponse.redirect(loginUrl);
  }

  // Guard /admin routes: only superadmin role allowed
  if (pathnameWithoutLocale.startsWith("/admin") && isLoggedIn) {
    const role = (req.auth?.user as { role?: string })?.role;
    if (role !== "superadmin") {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
    }
  }

  // =================================================================
  // 3. next-intl vs Public site slug rewrite
  // =================================================================
  const firstSegment = pathname.split("/")[1] || "";
  const isLocale = routing.locales.includes(firstSegment as "id" | "en");
  const isIntlRootPath = INTL_ROOT_PATHS.has(firstSegment.toLowerCase());
  const isShellOrSystem =
    isProtected ||
    pathname.startsWith("/wizard") ||
    pathnameWithoutLocale.startsWith("/wizard") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/p/") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/themes") ||
    pathname.startsWith("/_next") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/sitemap");

  // Jika merupakan rute marketing/auth (dengan atau tanpa prefix locale) atau root "/":
  // Jalankan intlMiddleware agar ditangani oleh next-intl (redirect ke /id/login atau /en/login)
  if (isLocale || isIntlRootPath || pathname === "/") {
    return intlMiddleware(req as unknown as NextRequest);
  }

  // Jika bukan locale, bukan root, bukan auth/marketing, dan bukan sistem:
  // Berarti ini slug landing page publik (contoh: /klinik-gigi -> rewrite ke /p/klinik-gigi)
  if (!isShellOrSystem) {
    const rewriteUrl = req.nextUrl.clone();
    rewriteUrl.pathname = `/p${pathname}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - robots.txt (handled by app/robots.ts)
     * - sitemap.xml / sitemap (handled by app/sitemap.ts)
     * - assets/ (public static assets)
     * - themes/ (public theme CSS)
     * - api/ routes (handled by their own route handlers)
     */
    "/((?!_next/static|_next/image|_next/webpack-hmr|favicon\\.ico|robots\\.txt|sitemap\\.xml|sitemap|assets/|themes/|api/).*)",
  ],
};