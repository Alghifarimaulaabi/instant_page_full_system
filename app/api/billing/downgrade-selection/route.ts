import { NextRequest } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan } from "@/lib/domain/plans";
import { logActivity } from "@/lib/activity-logger";
import { z } from "zod";

const downgradeSelectionSchema = z.object({
  activeSiteIds: z.array(z.string().uuid("Setiap ID situs harus berupa UUID yang valid")),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json().catch(() => ({}));
    const parsed = downgradeSelectionSchema.safeParse(body);

    if (!parsed.success) {
      const issueMsg = parsed.error.issues?.[0]?.message || "Input tidak valid";
      return errorResponse("BAD_REQUEST", issueMsg, 400);
    }

    const { activeSiteIds } = parsed.data;
    const plan = await getUserActivePlan(session.user.id);
    const maxPublishedSites = plan ? plan.maxPublishedSites : 0;
    const planName = plan ? plan.name : "Belum Berlangganan";

    // 1. Validasi: Jumlah situs terpilih tidak boleh melebihi kuota paket aktif
    if (activeSiteIds.length > maxPublishedSites) {
      return errorResponse(
        "EXCEEDS_PLAN_LIMIT",
        `Jumlah situs terpilih (${activeSiteIds.length}) melebihi kuota paket Anda '${planName}' (maksimal ${maxPublishedSites} situs).`,
        400
      );
    }

    // 2. Ambil semua situs milik user yang relevan (bukan archived)
    const userSites = await prisma.site.findMany({
      where: {
        userId: session.user.id,
        status: { notIn: ["archived"] },
      },
      select: {
        id: true,
        slug: true,
        status: true,
      },
    });

    const userSiteIds = new Set(userSites.map((s) => s.id));

    // Pastikan seluruh activeSiteIds adalah milik user
    for (const siteId of activeSiteIds) {
      if (!userSiteIds.has(siteId)) {
        return errorResponse(
          "FORBIDDEN",
          `Situs dengan ID '${siteId}' tidak ditemukan atau bukan milik Anda`,
          403
        );
      }
    }

    // Filter situs terpilih dan situs yang harus di-downgrade (offline_downgraded)
    const sitesToMakeOnline = userSites.filter(
      (s) => activeSiteIds.includes(s.id) && s.status !== "suspended"
    );

    const sitesToMakeOffline = userSites.filter(
      (s) =>
        !activeSiteIds.includes(s.id) &&
        (s.status === "published" || s.status === "offline_downgraded")
    );

    const onlineSiteIds = sitesToMakeOnline.map((s) => s.id);
    const offlineSiteIds = sitesToMakeOffline.map((s) => s.id);

    // 3. Update database dalam transaksi
    await prisma.$transaction(async (tx) => {
      if (onlineSiteIds.length > 0) {
        await tx.site.updateMany({
          where: { id: { in: onlineSiteIds } },
          data: { status: "published" },
        });
      }

      if (offlineSiteIds.length > 0) {
        await tx.site.updateMany({
          where: { id: { in: offlineSiteIds } },
          data: { status: "offline_downgraded" },
        });
      }
    });

    // 4. Revalidasi cache SSR publik untuk semua situs yang terkena pembaruan
    for (const s of [...sitesToMakeOnline, ...sitesToMakeOffline]) {
      try {
        const safeRevalidateTag = revalidateTag as unknown as (tag: string) => void;
        safeRevalidateTag(`site:${s.slug}`);
        safeRevalidateTag(`site-${s.slug}`);
        revalidatePath(`/${s.slug}`);
      } catch (err) {
        console.warn(`[DowngradeSelection] Revalidate note for ${s.slug}:`, err);
      }
    }

    // 5. Catat log aktivitas
    await logActivity(session.user.id, "DOWNGRADE_SITE_SELECTION", {
      activeSiteIds: onlineSiteIds,
      offlineSiteIds,
      onlineCount: onlineSiteIds.length,
      offlineCount: offlineSiteIds.length,
    });

    return successResponse({
      onlineSites: onlineSiteIds.length,
      offlineSites: offlineSiteIds.length,
    });
  } catch (error: unknown) {
    console.error("[POST_DOWNGRADE_SELECTION_ERROR]", error);
    return errorResponse(
      "SERVER_ERROR",
      error instanceof Error ? error.message : "Gagal memproses alur pemilu situs downgrade",
      500
    );
  }
}
