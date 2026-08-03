import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const suspendSchema = z.object({
  reason: z.string().min(1, "Alasan penangguhan (suspend) wajib diisi"),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized || !adminCheck.user) {
      return adminCheck.response;
    }

    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const validation = suspendSchema.safeParse(body);

    const reason = validation.success ? validation.data.reason : "Penangguhan oleh admin";

    const suspendedSite = await prisma.site.update({
      where: { id },
      data: {
        status: "suspended",
        suspendedReason: reason,
        suspendedAt: new Date(),
      },
    });

    await logActivity(adminCheck.user.id, "ADMIN_SUSPEND_SITE", {
      siteId: id,
      reason,
    });

    return successResponse(suspendedSite);
  } catch (error) {
    console.error("POST /api/admin/sites/:id/suspend error:", error);
    return errorResponse("SERVER_ERROR", "Gagal menangguhkan situs", 500);
  }
}
