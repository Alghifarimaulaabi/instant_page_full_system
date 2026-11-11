import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { syncMidtransTransactionStatus, syncUserPendingInvoices } from "@/lib/midtrans";
import { logActivity } from "@/lib/activity-logger";
import { calculateSubscriptionPeriodEnd } from "@/lib/domain/plans";
import { revalidateUserSitesCache } from "@/lib/cache-revalidation";
import { z } from "zod";

const syncSchema = z.object({
  orderId: z.string().optional(),
  // Hasil callback dari Snap.js (onSuccess / onPending / onError)
  callbackResult: z
    .object({
      transaction_status: z.string().optional(),
      order_id: z.string().optional(),
      fraud_status: z.string().optional(),
      status_code: z.string().optional(),
    })
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json().catch(() => ({}));
    const parsed = syncSchema.safeParse(body);
    const orderId = parsed.success ? parsed.data.orderId : undefined;
    const callbackResult = parsed.success ? parsed.data.callbackResult : undefined;

    // Jika ada callbackResult dari Snap.js onSuccess, langsung proses
    if (orderId && callbackResult) {
      const txStatus = callbackResult.transaction_status;
      const fraudStatus = callbackResult.fraud_status;

      const isSuccess =
        txStatus === "settlement" ||
        txStatus === "capture" ||
        (callbackResult.status_code === "200");

      const isFraudDenied = fraudStatus === "deny";

      if (isSuccess && !isFraudDenied) {
        // Langsung update invoice & subscription dari callback
        const invoice = await prisma.invoice.findUnique({
          where: { midtransOrderId: orderId },
          include: { subscription: true },
        });

        if (invoice && invoice.status !== "paid") {
          const paidDate = new Date();
          const currentPeriodEnd = calculateSubscriptionPeriodEnd(paidDate, invoice.subscription.plan);

          // Nonaktifkan subscription active lama milik user
          await prisma.subscription.updateMany({
            where: {
              userId: invoice.subscription.userId,
              id: { not: invoice.subscriptionId },
              status: "active",
            },
            data: { status: "expired" },
          });

          await prisma.$transaction([
            prisma.invoice.update({
              where: { id: invoice.id },
              data: {
                status: "paid",
                paidAt: paidDate,
              },
            }),
            prisma.subscription.update({
              where: { id: invoice.subscriptionId },
              data: {
                status: "active",
                currentPeriodEnd,
              },
            }),
          ]);

          await logActivity(invoice.subscription.userId, "PAYMENT_SUCCESS", {
            orderId,
            plan: invoice.subscription.plan,
            amount: invoice.amount,
            source: "snap_callback",
          });

          await revalidateUserSitesCache(invoice.subscription.userId);

          return successResponse({
            orderId,
            synced: true,
            status: "paid",
          });
        }

        return successResponse({
          orderId,
          synced: true,
          status: invoice?.status || "paid",
        });
      }
    }

    // Fallback: coba sync via Midtrans API (untuk webhook / manual sync)
    if (orderId) {
      const updatedInvoice = await syncMidtransTransactionStatus(orderId);
      await revalidateUserSitesCache(session.user.id);
      return successResponse({
        orderId,
        synced: true,
        status: updatedInvoice?.status || "pending",
      });
    }

    // Sync semua invoice pending milik user
    await syncUserPendingInvoices(session.user.id);
    await revalidateUserSitesCache(session.user.id);
    return successResponse({
      synced: true,
      message: "Semua invoice pending milik user telah disinkronkan",
    });
  } catch (error: any) {
    console.error("[POST_SYNC_STATUS_ERROR]", error);
    return errorResponse("SERVER_ERROR", error.message || "Gagal menyinkronkan status", 500);
  }
}
