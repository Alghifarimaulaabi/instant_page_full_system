import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";
import { revalidateSiteCache } from "@/lib/cache-revalidation";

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
    revalidateSiteCache(site.slug);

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
