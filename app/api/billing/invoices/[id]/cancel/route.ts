import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getMidtransSnap } from "@/lib/midtrans";
import { logActivity } from "@/lib/activity-logger";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const { id: invoiceId } = await params;

    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        subscription: true,
      },
    });

    if (!invoice) {
      return errorResponse("NOT_FOUND", "Invoice tidak ditemukan", 404);
    }

    // Pastikan invoice milik user yang login
    if (invoice.subscription.userId !== session.user.id) {
      return errorResponse("FORBIDDEN", "Anda tidak memiliki akses ke invoice ini", 403);
    }

    // Pastikan invoice masih pending
    if (invoice.status !== "pending") {
      return errorResponse(
        "BAD_REQUEST",
        "Hanya pesanan dengan status 'Menunggu' yang dapat dibatalkan",
        400
      );
    }

    // Batalkan transaksi di Midtrans (graceful jika Midtrans error/belum ada transaksi terbuka)
    try {
      const snap = getMidtransSnap();
      if (snap?.transaction?.cancel) {
        await snap.transaction.cancel(invoice.midtransOrderId);
      }
    } catch (midtransErr: unknown) {
      console.warn(
        `[MIDTRANS_CANCEL_WARN] Tidak dapat membatalkan di Midtrans API untuk ${invoice.midtransOrderId}:`,
        midtransErr instanceof Error ? midtransErr.message : midtransErr
      );
    }

    // Update status invoice & subscription di DB
    await prisma.$transaction(async (tx) => {
      await tx.invoice.update({
        where: { id: invoiceId },
        data: {
          status: "cancelled",
        },
      });

      // Jika subscription masih pending, batalkan juga
      if (invoice.subscription.status === "pending") {
        await tx.subscription.update({
          where: { id: invoice.subscriptionId },
          data: {
            status: "cancelled",
          },
        });
      }
    });

    // Catat log aktivitas pembatalan oleh user
    await logActivity(session.user.id, "ORDER_CANCELLED", {
      invoiceId: invoice.id,
      midtransOrderId: invoice.midtransOrderId,
      plan: invoice.subscription.plan,
      amount: invoice.amount,
      cancelledBy: "user",
    });

    return successResponse({
      message: "Pesanan berhasil dibatalkan",
      invoiceId,
      status: "cancelled",
    });
  } catch (error: unknown) {
    console.error("[POST_BILLING_INVOICE_CANCEL_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal membatalkan pesanan", 500);
  }
}
