// @ts-expect-error midtrans-client does not provide complete built-in typescript declarations
import midtransClient from "midtrans-client";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/activity-logger";
import { calculateSubscriptionPeriodEnd } from "@/lib/domain/plans";

export function isMidtransProduction(): boolean {

  return process.env.MIDTRANS_IS_PRODUCTION === "true";
}

export function getMidtransSnap() {
  const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
  const clientKey = process.env.MIDTRANS_CLIENT_KEY || "";
  const isProduction = isMidtransProduction();

  return new midtransClient.Snap({
    isProduction,
    serverKey,
    clientKey,
  });
}

export interface SnapTransactionItem {
  id: string;
  price: number;
  quantity: number;
  name: string;
}

export interface CreateSnapTransactionParams {
  orderId: string;
  amount: number;
  customerName?: string | null;
  customerEmail: string;
  itemDetails: SnapTransactionItem[];
  originUrl?: string;
  finishUrl?: string;
  unfinishUrl?: string;
  errorUrl?: string;
}

export async function createSnapTransaction(params: CreateSnapTransactionParams): Promise<{
  snapToken: string;
  snapUrl: string;
}> {
  const snap = getMidtransSnap();

  // Dynamic Base URL detection (Prioritize originUrl from request header, then NEXT_PUBLIC_APP_URL / VERCEL_URL)
  const rawBaseUrl =
    params.originUrl ||
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    (process.env.AUTH_URL && !process.env.AUTH_URL.includes("localhost") ? process.env.AUTH_URL : null) ||
    "http://localhost:3000";

  const baseUrl = rawBaseUrl.replace(/\/$/, "");

  const parameter = {
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.amount,
    },
    credit_card: {
      secure: true,
    },
    customer_details: {
      first_name: params.customerName || "Pelanggan",
      email: params.customerEmail,
    },
    item_details: params.itemDetails,
    callbacks: {
      finish: params.finishUrl || `${baseUrl}/dashboard/billing?status=success&order_id=${params.orderId}`,
      unfinish: params.unfinishUrl || `${baseUrl}/dashboard/billing?status=unfinish&order_id=${params.orderId}`,
      error: params.errorUrl || `${baseUrl}/dashboard/billing?status=error&order_id=${params.orderId}`,
    },
  };

  const transaction = await snap.createTransaction(parameter);
  return {
    snapToken: transaction.token,
    snapUrl: transaction.redirect_url,
  };
}

/**
 * Verifikasi signature key yang dikirim oleh webhook Midtrans
 * Formula: SHA512(order_id + status_code + gross_amount + ServerKey)
 */
export function verifyMidtransSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  signatureKey: string
): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
  const rawString = `${orderId}${statusCode}${grossAmount}${serverKey}`;
  const computedHash = crypto.createHash("sha512").update(rawString).digest("hex");
  return computedHash === signatureKey;
}

export function parseMidtransDate(dateStr?: string | null): Date {
  if (!dateStr) return new Date();
  try {
    const formattedStr = dateStr.includes(" ") ? dateStr.replace(" ", "T") : dateStr;
    const d = new Date(formattedStr);
    return isNaN(d.getTime()) ? new Date() : d;
  } catch {
    return new Date();
  }
}

/**
 * Memeriksa dan memperbarui status transaksi secara langsung dari API Midtrans
 */
export async function syncMidtransTransactionStatus(orderId: string) {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { midtransOrderId: orderId },
      include: { subscription: true },
    });

    if (!invoice) return null;
    if (invoice.status !== "pending") return invoice;

    const snap = getMidtransSnap();
    const response = await snap.transaction.status(orderId);

    const transactionStatus = response.transaction_status;
    const fraudStatus = response.fraud_status;
    const settlementTime = response.settlement_time;

    const isSuccess =
      transactionStatus === "settlement" ||
      (transactionStatus === "capture" && fraudStatus === "accept");

    const responseOrderId = response.order_id;
    const responseAmount =
      response.gross_amount !== undefined && response.gross_amount !== null
        ? Math.round(Number(response.gross_amount))
        : invoice.amount;
    const isValidOrderAndAmount =
      (!responseOrderId || responseOrderId === orderId) &&
      !Number.isNaN(responseAmount) &&
      responseAmount === invoice.amount;

    if (isSuccess && !isValidOrderAndAmount) {
      console.warn(
        `[SYNC_MIDTRANS_STATUS] Mismatch order/amount untuk Order ID ${orderId}: expected ${invoice.amount}, got ${response.gross_amount}`
      );
      return invoice;
    }

    if (isSuccess) {
      const paidDate = parseMidtransDate(settlementTime);
      const currentPeriodEnd = calculateSubscriptionPeriodEnd(paidDate, invoice.subscription.plan);

      // Nonaktifkan subscription active lama milik user jika ada
      await prisma.subscription.updateMany({
        where: {
          userId: invoice.subscription.userId,
          id: { not: invoice.subscriptionId },
          status: "active",
        },
        data: {
          status: "expired",
        },
      });

      const [updatedInvoice] = await prisma.$transaction([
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
      });

      return updatedInvoice;
    }

    const isFailed =
      transactionStatus === "expire" ||
      transactionStatus === "cancel" ||
      transactionStatus === "deny";

    if (isFailed) {
      const [updatedInvoice] = await prisma.$transaction([
        prisma.invoice.update({
          where: { id: invoice.id },
          data: { status: "failed" },
        }),
        prisma.subscription.update({
          where: { id: invoice.subscriptionId },
          data: { status: "expired" },
        }),
      ]);

      await logActivity(invoice.subscription.userId, "PAYMENT_FAILED", {
        orderId,
        plan: invoice.subscription.plan,
        status: transactionStatus,
      });

      return updatedInvoice;
    }

    return invoice;
  } catch (error: unknown) {
    // Handle 404 "Transaction doesn't exist" gracefully (umum di Sandbox)
    const err = error as {
      httpStatusCode?: number | string;
      ApiResponse?: { status_code?: number | string };
      message?: string;
    };
    const statusCode = err?.httpStatusCode || err?.ApiResponse?.status_code;
    if (statusCode === 404 || statusCode === "404") {
      console.warn(`[SYNC_MIDTRANS_STATUS] Transaction not found at Midtrans for Order ID: ${orderId} (likely Sandbox behavior)`);
      return null;
    }
    console.error(`[SYNC_MIDTRANS_STATUS_ERROR] Order ID ${orderId}:`, err?.message || error);
    return null;
  }
}

/**
 * Sinkronkan seluruh invoice pending milik user dengan API Midtrans
 */
export async function syncUserPendingInvoices(userId: string) {
  try {
    const pendingInvoices = await prisma.invoice.findMany({
      where: {
        subscription: { userId },
        status: "pending",
      },
    });

    for (const inv of pendingInvoices) {
      await syncMidtransTransactionStatus(inv.midtransOrderId);
    }
  } catch (error) {
    console.error("[SYNC_USER_PENDING_INVOICES_ERROR]:", error);
  }
}

