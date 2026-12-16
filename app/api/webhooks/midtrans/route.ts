import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyMidtransSignature, parseMidtransDate } from "@/lib/midtrans";
import { logActivity } from "@/lib/activity-logger";
import { calculateSubscriptionPeriodEnd } from "@/lib/domain/plans";
import { revalidateUserSitesCache } from "@/lib/cache-revalidation";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Midtrans webhook notification endpoint is active",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json(
        { success: false, error: { code: "BAD_REQUEST", message: "Payload JSON tidak valid" } },
        { status: 400 }
      );
    }

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      fraud_status,
      settlement_time,
    } = body;

    if (!order_id || !status_code || !gross_amount || !signature_key) {
      return NextResponse.json(
        { success: false, error: { code: "BAD_REQUEST", message: "Atribut notification Midtrans tidak lengkap" } },
        { status: 400 }
      );
    }

    // 1. Verifikasi Signature Hash SHA512 demi keamanan
    const isValidSignature = verifyMidtransSignature(
      order_id,
      String(status_code),
      String(gross_amount),
      signature_key
    );

    if (!isValidSignature) {
      console.warn(`[MIDTRANS_WEBHOOK] Invalid signature untuk Order ID: ${order_id}`);
      return NextResponse.json(
        { success: false, error: { code: "INVALID_SIGNATURE", message: "Signature key tidak valid" } },
        { status: 400 }
      );
    }

    // 2. Cari Invoice berdasarkan midtransOrderId
    const invoice = await prisma.invoice.findUnique({
      where: { midtransOrderId: order_id },
      include: { subscription: true },
    });

    if (!invoice) {
      console.warn(`[MIDTRANS_WEBHOOK] Invoice tidak ditemukan untuk Order ID: ${order_id}`);
      return NextResponse.json({
        success: true,
        message: "Invoice tidak ditemukan, notification diabaikan secara aman",
      });
    }

    // 3. Idempotensi — Jika invoice sudah status 'paid', abaikan pemrosesan ulang
    if (invoice.status === "paid") {
      return NextResponse.json({
        success: true,
        message: "Transaksi telah diproses sebelumnya (idempotent)",
      });
    }

    // 4. Proses Transaksi Berdasarkan transaction_status
    const isSuccess =
      transaction_status === "settlement" ||
      (transaction_status === "capture" && fraud_status === "accept");

    if (isSuccess) {
      const paidDate = parseMidtransDate(settlement_time);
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
        orderId: order_id,
        plan: invoice.subscription.plan,
        amount: invoice.amount,
      });

      await revalidateUserSitesCache(invoice.subscription.userId);

      return NextResponse.json({
        success: true,
        message: "Pembayaran berhasil diproses dan langganan diaktifkan",
      });
    }

    const isFailed =
      transaction_status === "expire" ||
      transaction_status === "cancel" ||
      transaction_status === "deny";

    if (isFailed) {
      await prisma.$transaction([
        prisma.invoice.update({
          where: { id: invoice.id },
          data: { status: "failed" },
        }),
        prisma.subscription.update({
          where: { id: invoice.subscriptionId },
          data: { status: "pending" },
        }),
      ]);

      await logActivity(invoice.subscription.userId, "PAYMENT_FAILED", {
        orderId: order_id,
        plan: invoice.subscription.plan,
        status: transaction_status,
      });

      return NextResponse.json({
        success: true,
        message: `Transaksi ber-status '${transaction_status}', invoice ditandai failed, subscription tetap pending`,
      });
    }

    // Untuk status 'pending' atau status lainnya
    return NextResponse.json({
      success: true,
      message: `Status transaksi '${transaction_status}' diterima`,
    });
  } catch (error: unknown) {
    console.error("[MIDTRANS_WEBHOOK_ERROR]", error);
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada webhook handler" } },
      { status: 500 }
    );
  }
}
