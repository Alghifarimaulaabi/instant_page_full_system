import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse, NO_STORE_HEADERS } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";
import { getUserActivePlan, shouldShowBrandingMark } from "@/lib/domain/plans";
import { revalidateSiteCache } from "@/lib/cache-revalidation";
import { normalizeWhatsAppDigits, cleanInstagramUsername } from "@/lib/social-links";
import { sanitizePuckData } from "@/lib/puckeditor/sanitize";

export const dynamic = "force-dynamic";

const updateSiteSchema = z.object({
  title: z.string().optional(),
  themeId: z.string().optional(),
  themeOverrides: z.record(z.string(), z.unknown()).optional(),
  draftData: z.record(z.string(), z.unknown()).optional(),
  // SEO Fields
  seoTitle: z.string().max(60, "SEO Title maksimal 60 karakter").optional().nullable(),
  seoDescription: z.string().max(160, "Meta description maksimal 160 karakter").optional().nullable(),
  seoKeywords: z.string().optional().nullable(),
  seoOgImage: z.string().url("URL gambar OG harus valid").optional().nullable().or(z.literal("")),
  // Social media
  socialWhatsapp: z.string().optional().nullable(),
  socialInstagram: z.string().optional().nullable(),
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

    const activePlan = await getUserActivePlan(authCheck.user!.id).catch(() => null);
    const showBrandingMark = shouldShowBrandingMark(activePlan);

    return successResponse(
      {
        ...authCheck.site,
        noBranding: !showBrandingMark,
        showBrandingMark,
      },
      200,
      {},
      NO_STORE_HEADERS
    );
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

    const { title, themeId, themeOverrides, draftData, seoTitle, seoDescription, seoKeywords, seoOgImage, socialWhatsapp, socialInstagram } = validation.data;

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (themeId !== undefined) updateData.themeId = themeId;
    if (themeOverrides !== undefined)
      updateData.themeOverrides = JSON.parse(JSON.stringify(themeOverrides));
    if (draftData !== undefined)
      updateData.draftData = sanitizePuckData(JSON.parse(JSON.stringify(draftData)));
    // SEO fields
    if (seoTitle !== undefined) updateData.seoTitle = seoTitle;
    if (seoDescription !== undefined) updateData.seoDescription = seoDescription;
    if (seoKeywords !== undefined) updateData.seoKeywords = seoKeywords;
    if (seoOgImage !== undefined) updateData.seoOgImage = seoOgImage || null;
    if (socialWhatsapp !== undefined) {
      updateData.socialWhatsapp = socialWhatsapp
        ? normalizeWhatsAppDigits(socialWhatsapp) || null
        : null;
    }
    if (socialInstagram !== undefined) {
      updateData.socialInstagram = socialInstagram
        ? cleanInstagramUsername(socialInstagram) || null
        : null;
    }

    const updatedSite = await prisma.site.update({
      where: { id },
      data: updateData,
    });

    const resolvedStatus = updatedSite?.status || authCheck.site?.status;
    const resolvedSlug = updatedSite?.slug || authCheck.site?.slug;
    const shouldRevalidatePublic =
      resolvedStatus === "published" &&
      Boolean(resolvedSlug) &&
      (socialWhatsapp !== undefined ||
        socialInstagram !== undefined ||
        seoTitle !== undefined ||
        seoDescription !== undefined ||
        seoKeywords !== undefined ||
        seoOgImage !== undefined ||
        title !== undefined ||
        themeId !== undefined ||
        themeOverrides !== undefined);

    if (shouldRevalidatePublic && resolvedSlug) {
      revalidateSiteCache(resolvedSlug);
    }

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

