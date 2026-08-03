import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized || !adminCheck.user) {
      return adminCheck.response;
    }

    const { id } = await params;

    const unsuspendedSite = await prisma.site.update({
      where: { id },
      data: {
        status: "draft",
        suspendedReason: null,
        suspendedAt: null,
      },
    });

    await logActivity(adminCheck.user.id, "ADMIN_UNSUSPEND_SITE", {
      siteId: id,
    });

    return successResponse(unsuspendedSite);
  } catch (error) {
    console.error("POST /api/admin/sites/:id/unsuspend error:", error);
    return errorResponse("SERVER_ERROR", "Gagal membatalkan penangguhan situs", 500);
  }
}
