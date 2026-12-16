import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { syncMidtransTransactionStatus, syncUserPendingInvoices } from "@/lib/midtrans";
import { revalidateUserSitesCache } from "@/lib/cache-revalidation";
import { z } from "zod";

const syncSchema = z.object({
  orderId: z.string().optional(),
  // Tetap diterima secara opsional demi kompatibilitas payload client,
  // namun tidak pernah dipercaya untuk mengubah status pembayaran.
  callbackResult: z.unknown().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json().catch(() => ({}));
    const parsed = syncSchema.safeParse(body);
    const orderId = parsed.success ? parsed.data.orderId?.trim() : undefined;

    // Jika orderId diberikan, verifikasi kepemilikan lalu sinkronkan langsung via API Midtrans (server-to-server)
    if (orderId) {
      const invoice = await prisma.invoice.findUnique({
        where: { midtransOrderId: orderId },
        include: {
          subscription: {
            select: { userId: true },
          },
        },
      });

      if (!invoice) {
        return errorResponse("NOT_FOUND", "Invoice tidak ditemukan", 404);
      }

      if (invoice.subscription.userId !== session.user.id) {
        return errorResponse("FORBIDDEN", "Anda tidak memiliki akses ke invoice ini", 403);
      }

      const updatedInvoice = await syncMidtransTransactionStatus(orderId);
      await revalidateUserSitesCache(session.user.id);

      return successResponse({
        orderId,
        synced: true,
        status: updatedInvoice?.status || invoice.status,
      });
    }

    // Sync semua invoice pending milik user langsung melalui API Midtrans
    await syncUserPendingInvoices(session.user.id);
    await revalidateUserSitesCache(session.user.id);
    return successResponse({
      synced: true,
      message: "Semua invoice pending milik user telah disinkronkan",
    });
  } catch (error: unknown) {
    console.error("[POST_SYNC_STATUS_ERROR]", error);
    return errorResponse(
      "SERVER_ERROR",
      error instanceof Error ? error.message : "Gagal menyinkronkan status",
      500
    );
  }
}
