// app/api/sites/check-slug/route.ts
import { NextRequest } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "dashboard",
  "editor",
  "www",
  "app",
  "auth",
  "login",
  "register",
  "settings",
  "billing",
  "docs",
  "help",
  "support",
  "static",
  "public",
  "assets",
  "instan",
  "instanpage",
]);

const checkSlugSchema = z.object({
  slug: z
    .string()
    .min(3, "Slug minimal 3 karakter")
    .max(63, "Slug maksimal 63 karakter")
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Slug hanya boleh huruf kecil, angka, dan strip (tidak boleh diawali/diakhiri strip)"
    ),
  siteId: z.string().uuid().optional(),
});

// GET /api/sites/check-slug?slug=xxx&siteId=xxx - Check slug availability (real-time, owner only)
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const { searchParams } = req.nextUrl;
    const validation = checkSlugSchema.safeParse({
      slug: searchParams.get("slug") ?? "",
      siteId: searchParams.get("siteId") ?? undefined,
    });

    if (!validation.success) {
      return successResponse({
        available: false,
        reason: validation.error.issues[0]?.message || "Slug tidak valid",
      });
    }

    const { slug, siteId } = validation.data;

    if (RESERVED_SLUGS.has(slug)) {
      return successResponse({
        available: false,
        reason: "Slug ini dicadangkan sistem, silakan gunakan slug lain",
      });
    }

    const existing = await prisma.site.findUnique({
      where: { slug },
      select: { id: true, userId: true },
    });

    // Available if no site has this slug, OR the slug belongs to the site being edited itself
    const available = !existing || existing.id === siteId;

    // Extra safety: if slug belongs to someone else's site, don't leak that fact beyond "unavailable"
    if (existing && existing.id !== siteId) {
      return successResponse({
        available: false,
        reason: "Slug sudah digunakan situs lain",
      });
    }

    return successResponse({ available, reason: available ? undefined : "Slug sudah digunakan" });
  } catch (error) {
    console.error("GET /api/sites/check-slug error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memeriksa ketersediaan slug", 500);
  }
}