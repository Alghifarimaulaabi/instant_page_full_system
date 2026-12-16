import type { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, NO_STORE_HEADERS } from "@/lib/api-response";
import {
  getUserActiveSubscriptionDetail,
  checkSiteQuota,
  checkPublishQuota,
  canUserUseTrial,
} from "@/lib/domain/plans";

export const dynamic = "force-dynamic";

export async function GET(req?: NextRequest) {
  void req;
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;

    // Ambil detail subscription aktif (termasuk trialing) & eligibility trial secara paralel
    const [activeDetail, isEligibleForTrial, latestSub] = await Promise.all([
      getUserActiveSubscriptionDetail(userId),
      canUserUseTrial(userId),
      prisma.subscription.findFirst({
        where: { userId },
        orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }],
      }),
    ]);

    const plan = activeDetail ? activeDetail.plan : null;

    // Ambil kuota situs & kuota publikasi secara paralel dengan menyertakan plan yang sudah ada
    const [siteQuota, publishQuota] = await Promise.all([
      checkSiteQuota(userId, plan),
      checkPublishQuota(userId, undefined, plan),
    ]);

    return successResponse(
      {
        plan,
        isTrial: activeDetail?.isTrial ?? false,
        canUseTrial: isEligibleForTrial,
        subscription: latestSub
          ? {
              id: latestSub.id,
              plan: latestSub.plan,
              status: latestSub.status,
              currentPeriodEnd: latestSub.currentPeriodEnd,
              trialStartedAt: latestSub.trialStartedAt,
              trialEndsAt: latestSub.trialEndsAt,
              createdAt: latestSub.createdAt,
              updatedAt: latestSub.updatedAt,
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
      },
      200,
      {},
      NO_STORE_HEADERS
    );
  } catch (error: unknown) {
    console.error("[GET_BILLING_SUBSCRIPTION_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data langganan", 500);
  }
}


