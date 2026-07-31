import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const updateSiteSchema = z.object({
  title: z.string().optional(),
  themeId: z.string().optional(),
  themeOverrides: z.record(z.string(), z.unknown()).optional(),
  draftData: z.record(z.string(), z.unknown()).optional(),
});

// GET /api/sites/:id - Get single site details (owner only)
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    return successResponse(authCheck.site);
  } catch (error) {
    console.error("GET /api/sites/:id error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil detail situs", 500);
  }
}

// PUT /api/sites/:id - Update site draftData/theme/title (autosave, owner only)
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    const body = await req.json();
    const validation = updateSiteSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const { title, themeId, themeOverrides, draftData } = validation.data;

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (themeId !== undefined) updateData.themeId = themeId;
    if (themeOverrides !== undefined)
      updateData.themeOverrides = JSON.parse(JSON.stringify(themeOverrides));
    if (draftData !== undefined)
      updateData.draftData = JSON.parse(JSON.stringify(draftData));

    const updatedSite = await prisma.site.update({
      where: { id },
      data: updateData,
    });

    return successResponse(updatedSite);
  } catch (error) {
    console.error("PUT /api/sites/:id error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui situs", 500);
  }
}

// DELETE /api/sites/:id - Delete site and associated media (owner only)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    // Delete associated media records first
    await prisma.media.deleteMany({
      where: { siteId: id },
    });

    // Delete site record
    await prisma.site.delete({
      where: { id },
    });

    await logActivity(authCheck.user!.id, "DELETE_SITE", { siteId: id });

    return successResponse({ deleted: true, id });
  } catch (error) {
    console.error("DELETE /api/sites/:id error:", error);
    return errorResponse("SERVER_ERROR", "Gagal menghapus situs", 500);
  }
}

