import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized || !authCheck.site || !authCheck.user) {
      return authCheck.response;
    }

    const archivedSite = await prisma.site.update({
      where: { id },
      data: {
        status: "archived",
      },
    });

    await logActivity(authCheck.user.id, "ARCHIVE_SITE", { siteId: id });

    return successResponse(archivedSite);
  } catch (error) {
    console.error("POST /api/sites/:id/archive error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengarsipkan situs", 500);
  }
}
