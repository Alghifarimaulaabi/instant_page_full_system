import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan, checkSiteQuota, checkPublishQuota } from "@/lib/domain/plans";
import { syncUserPendingInvoices } from "@/lib/midtrans";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;
    // Sinkronkan status invoice pending milik user dengan Midtrans (non-blocking)
    try { await syncUserPendingInvoices(userId); } catch (e) { /* ignore sync errors */ }

    const plan = await getUserActivePlan(userId);
    const siteQuota = await checkSiteQuota(userId);
    const publishQuota = await checkPublishQuota(userId);

    const subscription = await prisma.subscription.findFirst({
      where: {
        userId,
        status: "active",
      },
      orderBy: { createdAt: "desc" },
    });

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
