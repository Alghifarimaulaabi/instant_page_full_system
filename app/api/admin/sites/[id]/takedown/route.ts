import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized || !adminCheck.user) {
      return adminCheck.response;
    }

    const { id } = await params;
    const site = await prisma.site.findUnique({ where: { id } });

    if (!site) {
      return errorResponse("NOT_FOUND", "Situs tidak ditemukan", 404);
    }

    // Revalidate public tag cache immediately
    try {
      // @ts-expect-error — Next.js 16 types require 2 args but 1 is valid at runtime
      revalidateTag(`site:${site.slug}`);
    } catch (e) {
      console.warn("Revalidate tag warning during takedown:", e);
    }

    // Delete media records & site
    await prisma.media.deleteMany({ where: { siteId: id } });
    await prisma.site.delete({ where: { id } });

    await logActivity(adminCheck.user.id, "ADMIN_INSTANT_TAKEDOWN", {
      siteId: id,
      slug: site.slug,
    });

    return successResponse({ takedown: true, id, slug: site.slug });
  } catch (error) {
    console.error("DELETE /api/admin/sites/:id/takedown error:", error);
    return errorResponse("SERVER_ERROR", "Gagal melakukan instant takedown", 500);
  }
}
