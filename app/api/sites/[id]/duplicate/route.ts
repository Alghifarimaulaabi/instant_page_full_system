import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";
import { checkSiteQuota } from "@/lib/domain/plans";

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

    const quotaCheck = await checkSiteQuota(authCheck.user.id);
    if (!quotaCheck.allowed) {
      const planName = quotaCheck.plan?.name || "Belum Berlangganan";
      return errorResponse(
        "QUOTA_EXCEEDED",
        `Batas jumlah pembuatan situs untuk paket Anda (${planName}) telah tercapai (maksimal ${quotaCheck.limit} situs). Silakan tingkatkan paket langganan Anda.`,
        402
      );
    }

    const sourceSite = authCheck.site;
    const newTitle = `Salinan ${sourceSite.title}`;
    const cleanTitle = newTitle
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    const newSlug = `${cleanTitle || "site"}-${nanoid(6).toLowerCase()}`;

    const duplicatedSite = await prisma.site.create({
      data: {
        userId: authCheck.user.id,
        title: newTitle,
        slug: newSlug,
        businessTypeId: sourceSite.businessTypeId,
        layoutId: sourceSite.layoutId,
        themeId: sourceSite.themeId,
        themeOverrides: sourceSite.themeOverrides ? JSON.parse(JSON.stringify(sourceSite.themeOverrides)) : undefined,
        draftData: sourceSite.draftData ? JSON.parse(JSON.stringify(sourceSite.draftData)) : { content: [] },
        status: "draft",
      },
    });

    await logActivity(authCheck.user.id, "DUPLICATE_SITE", {
      originalSiteId: id,
      newSiteId: duplicatedSite.id,
    });

    return successResponse(duplicatedSite, 201);
  } catch (error) {
    console.error("POST /api/sites/:id/duplicate error:", error);
    return errorResponse("SERVER_ERROR", "Gagal menggandakan situs", 500);
  }
}
