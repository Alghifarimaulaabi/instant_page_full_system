import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

// POST /api/user/export-data - Ekspor seluruh data pribadi user (UU PDP FR-16)
export async function POST() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;

    // Query seluruh data personal user sesuai UU PDP
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        emailVerified: true,
        deletionRequestedAt: true,
        createdAt: true,
      },
    });

    const sites = await prisma.site.findMany({
      where: { userId },
      select: {
        id: true,
        slug: true,
        title: true,
        status: true,
        businessTypeId: true,
        layoutId: true,
        themeId: true,
        draftData: true,
        publishedData: true,
        publishedAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const siteIds = sites.map((s) => s.id);

    const media = await prisma.media.findMany({
      where: { siteId: { in: siteIds } },
      select: {
        id: true,
        siteId: true,
        filename: true,
        originalName: true,
        url: true,
        mimeType: true,
        size: true,
        uploadedAt: true,
      },
    });

    const leads = await prisma.lead.findMany({
      where: { siteId: { in: siteIds } },
      select: {
        id: true,
        siteId: true,
        name: true,
        phone: true,
        message: true,
        payload: true,
        status: true,
        createdAt: true,
      },
    });

    const activityLogs = await prisma.activityLog.findMany({
      where: { userId },
      select: {
        id: true,
        activity: true,
        details: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const subscriptions = await prisma.subscription.findMany({
      where: { userId },
      include: {
        invoices: {
          select: {
            id: true,
            midtransOrderId: true,
            amount: true,
            status: true,
            paidAt: true,
          },
        },
      },
    });

    const exportData = {
      exportedAt: new Date().toISOString(),
      format: "UU PDP Data Export",
      profile: user,
      sites,
      media,
      leads,
      activityLogs,
      subscriptions,
    };

    await logActivity(userId, "EXPORT_DATA");

    const jsonString = JSON.stringify(exportData, null, 2);

    return new Response(jsonString, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="pdp-data-${userId}.json"`,
      },
    });
  } catch (error) {
    console.error("POST /api/user/export-data error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengekspor data", 500);
  }
}
