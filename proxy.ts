import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Daftar host internal yang tidak perlu dilakukan domain lookup
const INTERNAL_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "instan.page",
  "www.instan.page",
]);

function isInternalHost(hostname: string): boolean {
  // Strip port jika ada
  const cleanHost = hostname.split(":")[0].toLowerCase();
  return (
    INTERNAL_HOSTS.has(cleanHost) ||
    cleanHost.endsWith(".instan.page") ||
    cleanHost.endsWith(".vercel.app")
  );
}

export default auth(async (req) => {
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;
  const hostname = req.headers.get("host") || "";
  const cleanHost = hostname.split(":")[0].toLowerCase();

  // =================================================================
  // 1. Custom Domain Rewrite — jika host bukan internal, cek apakah
  //    ada CustomDomain aktif yang terkait, lalu rewrite ke /[slug].
  // =================================================================
  if (!isInternalHost(hostname) && pathname === "/") {
    try {
      // Internal fetch ke /api/domains/resolve
      const resolveUrl = new URL("/api/domains/resolve", req.nextUrl.origin);
      resolveUrl.searchParams.set("domain", cleanHost);

      const resolveRes = await fetch(resolveUrl.toString(), {
        headers: { "x-internal-secret": process.env.INTERNAL_API_SECRET || "dev-secret" },
      });

      if (resolveRes.ok) {
        const data = await resolveRes.json();
        if (data?.data?.slug) {
          // Rewrite ke halaman publik /[slug] tanpa mengubah URL browser
          const rewriteUrl = req.nextUrl.clone();
          rewriteUrl.pathname = `/${data.data.slug}`;
          return NextResponse.rewrite(rewriteUrl);
        }
      }
    } catch (err) {
      console.error("Custom domain rewrite error:", err);
    }
  }

  // =================================================================
  // 2. Auth Guard — halaman yang memerlukan autentikasi
  // =================================================================
  const isProtected =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/editor") ||
    pathname.startsWith("/admin");

  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Guard /admin routes: only superadmin role allowed
  if (pathname.startsWith("/admin") && isLoggedIn) {
    const role = (req.auth?.user as any)?.role;
    if (role !== "superadmin") {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
    }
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
     * - assets/ (public static assets)
     * - themes/ (public theme CSS)
     * - api/ routes (handled by their own route handlers)
     */
    "/((?!_next/static|_next/image|_next/webpack-hmr|favicon\\.ico|assets/|themes/|api/).*)",
  ],
};
