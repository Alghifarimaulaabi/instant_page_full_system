import { NextRequest } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

// POST /api/sites/:id/unpublish - Change site status from published to draft (owner only)
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    const { site } = authCheck;

    // Check if site is suspended
    if (site.status === "suspended") {
      return errorResponse(
        "FORBIDDEN",
        "Situs ini dalam status ditangguhkan dan tidak dapat diubah statusnya.",
        403
      );
    }

    // Update status to draft
    const updatedSite = await prisma.site.update({
      where: { id },
      data: {
        status: "draft",
      },
    });

    // Revalidate cache for slug routes so public access is revoked immediately
    try {
      const safeRevalidateTag = revalidateTag as unknown as (tag: string, profile?: string) => void;
      if (site.slug) {
        safeRevalidateTag(`site:${site.slug}`);
        safeRevalidateTag(`site-${site.slug}`);
        revalidatePath(`/${site.slug}`);
      }
    } catch (revalidateError) {
      console.warn("[Unpublish API] Cache revalidation note:", revalidateError);
    }

    // Log activity
    await logActivity(authCheck.user!.id, "UNPUBLISH_SITE", {
      siteId: id,
      slug: site.slug,
    });

    return successResponse({
      id: updatedSite.id,
      slug: updatedSite.slug,
      status: updatedSite.status,
      unpublishedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("POST /api/sites/:id/unpublish error:", error);
    return errorResponse("SERVER_ERROR", "Gagal membatalkan publikasi situs", 500);
  }
}
