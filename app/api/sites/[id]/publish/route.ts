import { NextRequest } from "next/server";
import { z } from "zod";
import { revalidateTag, revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";
import { RESERVED_SLUGS, slugSchema } from "@/lib/slug";
import { checkPublishQuota } from "@/lib/domain/plans";

const publishSchema = z.object({
  slug: slugSchema.optional(),
});

// POST /api/sites/:id/publish - Publish draft data to publishedData (owner only)
export async function POST(
  req: NextRequest,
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
        "Situs ini dalam status ditangguhkan dan tidak dapat dipublikasikan.",
        403
      );
    }

    // Check publish quota
    const publishQuotaCheck = await checkPublishQuota(authCheck.user!.id, id);
    if (!publishQuotaCheck.allowed) {
      const planName = publishQuotaCheck.plan?.name || "Belum Berlangganan";
      return errorResponse(
        "QUOTA_EXCEEDED",
        `Batas jumlah situs dipublikasikan untuk paket Anda (${planName}) telah tercapai (maksimal ${publishQuotaCheck.limit} situs). Silakan tingkatkan paket langganan Anda.`,
        402
      );
    }

    const body = await req.json().catch(() => ({}));
    const validation = publishSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input slug tidak valid",
        400,
        validation.error.format()
      );
    }

    const requestedSlug = validation.data.slug?.trim();
    const finalSlug = requestedSlug || site.slug;

    // Validate slug uniqueness & reserved list if slug is being updated
    if (requestedSlug && requestedSlug !== site.slug) {
      if (RESERVED_SLUGS.has(requestedSlug)) {
        return errorResponse(
          "SLUG_RESERVED",
          "Slug ini dicadangkan oleh sistem. Silakan gunakan slug lain.",
          409
        );
      }

      const existingSite = await prisma.site.findUnique({
        where: { slug: requestedSlug },
        select: { id: true },
      });

      if (existingSite && existingSite.id !== id) {
        return errorResponse(
          "SLUG_EXISTS",
          "Slug sudah digunakan oleh situs lain. Silakan gunakan slug lain.",
          409
        );
      }
    }

    // Copy draftData to publishedData & update status
    const publishedData = JSON.parse(JSON.stringify(site.draftData));
    const now = new Date();

    const updatedSite = await prisma.site.update({
      where: { id },
      data: {
        slug: finalSlug,
        status: "published",
        publishedData,
        publishedAt: now,
      },
    });

    // Revalidate cache for old and new slug routes
    try {
      const safeRevalidateTag = revalidateTag as unknown as (tag: string, profile?: string) => void;
      safeRevalidateTag(`site:${finalSlug}`);
      safeRevalidateTag(`site-${finalSlug}`);
      if (site.slug && site.slug !== finalSlug) {
        safeRevalidateTag(`site:${site.slug}`);
        safeRevalidateTag(`site-${site.slug}`);
      }
      revalidatePath(`/${finalSlug}`);
    } catch (revalidateError) {
      console.warn("[Publish API] Cache revalidation note:", revalidateError);
    }

    // Log activity
    await logActivity(authCheck.user!.id, "PUBLISH_SITE", {
      siteId: id,
      slug: finalSlug,
      previousSlug: site.slug,
    });

    return successResponse({
      id: updatedSite.id,
      url: `https://instan.page/${finalSlug}`,
      slug: updatedSite.slug,
      status: updatedSite.status,
      publishedAt: updatedSite.publishedAt,
    });
  } catch (error) {
    console.error("POST /api/sites/:id/publish error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mempublikasikan situs", 500);
  }
}
