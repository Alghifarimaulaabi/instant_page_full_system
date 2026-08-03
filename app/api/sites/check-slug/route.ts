// app/api/sites/check-slug/route.ts
import { NextRequest } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { RESERVED_SLUGS, slugSchema } from "@/lib/slug";

const checkSlugSchema = z.object({
  slug: slugSchema,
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