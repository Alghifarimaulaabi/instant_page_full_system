import { NextRequest } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { buildInitialPuckData } from "@/lib/domain/content-packs";
import { logActivity } from "@/lib/activity-logger";
import { checkSiteQuota } from "@/lib/domain/plans";

const createSiteSchema = z.object({
  title: z.string().min(1, "Judul situs wajib diisi"),
  businessTypeId: z.string().min(1, "Niche / Tipe bisnis wajib diisi"),
  layoutId: z.string().min(1, "Layout ID wajib diisi"),
  themeId: z.string().min(1, "Theme ID wajib diisi"),
  themeOverrides: z.record(z.string(), z.unknown()).optional(),
});

function generateSlug(title: string): string {
  const cleanTitle = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  
  const baseSlug = cleanTitle || "site";
  const uniqueSuffix = nanoid(6).toLowerCase();
  return `${baseSlug}-${uniqueSuffix}`;
}

// GET /api/sites - List sites for logged-in user
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const sites = await prisma.site.findMany({
      where: {
        userId: session.user.id,
      },
      select: {
        id: true,
        slug: true,
        title: true,
        status: true,
        businessTypeId: true,
        layoutId: true,
        themeId: true,
        publishedAt: true,
        createdAt: true,
        updatedAt: true,
        seoTitle: true,
        seoDescription: true,
        seoKeywords: true,
        seoOgImage: true,
        socialWhatsapp: true,
        socialInstagram: true,
        customDomain: { select: { domain: true, status: true } },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return successResponse(sites);
  } catch (error) {
    console.error("GET /api/sites error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil daftar situs", 500);
  }
}

// POST /api/sites - Create a new site
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const quotaCheck = await checkSiteQuota(session.user.id);
    if (!quotaCheck.allowed) {
      const planName = quotaCheck.plan?.name || "Belum Berlangganan";
      return errorResponse(
        "QUOTA_EXCEEDED",
        `Batas jumlah pembuatan situs untuk paket Anda (${planName}) telah tercapai (maksimal ${quotaCheck.limit} situs). Silakan tingkatkan paket langganan Anda.`,
        402
      );
    }

    const body = await req.json();
    const validation = createSiteSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const { title, businessTypeId, layoutId, themeId, themeOverrides } =
      validation.data;

    let slug = generateSlug(title);
    let attempts = 0;
    while (await prisma.site.findUnique({ where: { slug } })) {
      slug = generateSlug(title);
      attempts++;
      if (attempts > 5) break;
    }

    const initialDraftData = buildInitialPuckData({
      businessTypeId,
      layoutId,
      themeId,
      title,
      themeOverrides,
    });

    const site = await prisma.site.create({
      data: {
        userId: session.user.id,
        title,
        slug,
        businessTypeId,
        layoutId,
        themeId,
        themeOverrides: themeOverrides ? JSON.parse(JSON.stringify(themeOverrides)) : undefined,
        draftData: initialDraftData,
        status: "draft",
      },
    });

    await logActivity(session.user.id, "CREATE_SITE", {
      siteId: site.id,
      slug: site.slug,
      title: site.title,
    });

    return successResponse(
      {
        id: site.id,
        slug: site.slug,
        title: site.title,
        status: site.status,
        businessTypeId: site.businessTypeId,
        layoutId: site.layoutId,
        themeId: site.themeId,
        createdAt: site.createdAt,
      },
      201
    );
  } catch (error) {
    console.error("POST /api/sites error:", error);
    return errorResponse("SERVER_ERROR", "Gagal membuat situs baru", 500);
  }
}
