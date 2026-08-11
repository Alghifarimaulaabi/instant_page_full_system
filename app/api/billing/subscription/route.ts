import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan, checkSiteQuota, checkPublishQuota } from "@/lib/domain/plans";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;

    // Ambil plan dan subscription aktif secara paralel
    const [plan, subscription] = await Promise.all([
      getUserActivePlan(userId),
      prisma.subscription.findFirst({
        where: {
          userId,
          status: "active",
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    // Ambil kuota situs & kuota publikasi secara paralel dengan menyertakan plan yang sudah ada
    const [siteQuota, publishQuota] = await Promise.all([
      checkSiteQuota(userId, plan),
      checkPublishQuota(userId, undefined, plan),
    ]);

    return successResponse({
      plan,
      subscription: subscription
        ? {
            id: subscription.id,
            plan: subscription.plan,
            status: subscription.status,
            currentPeriodEnd: subscription.currentPeriodEnd,
            createdAt: subscription.createdAt,
          }
        : null,
      siteQuota: {
        currentCount: siteQuota.currentCount,
        limit: siteQuota.limit,
        allowed: siteQuota.allowed,
      },
      publishQuota: {
        currentPublishedCount: publishQuota.currentPublishedCount,
        limit: publishQuota.limit,
        allowed: publishQuota.allowed,
      },
    });
  } catch (error: any) {
    console.error("[GET_BILLING_SUBSCRIPTION_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data langganan", 500);
  }
}

