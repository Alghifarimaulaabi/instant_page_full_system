import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const updateInvoiceSchema = z.object({
  status: z.enum(["pending", "paid", "failed", "cancelled"], {
    errorMap: () => ({ message: "Status invoice harus 'pending', 'paid', 'failed', atau 'cancelled'" }),
  }),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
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

    const body = await req.json();
    const validation = updateInvoiceSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400
      );
    }

    const { status } = validation.data;

    // Transaction to sync invoice and subscription status
    const result = await prisma.$transaction(async (tx) => {
      const updatedInvoice = await tx.invoice.update({
        where: { id: invoiceId },
        data: {
          status,
          paidAt: status === "paid" ? new Date() : invoice.paidAt,
        },
      });

      let updatedSubscription = null;

      if (status === "paid") {
        const currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        updatedSubscription = await tx.subscription.update({
          where: { id: invoice.subscriptionId },
          data: {
            status: "active",
            currentPeriodEnd,
          },
        });
      } else if (status === "cancelled" || status === "failed") {
        updatedSubscription = await tx.subscription.update({
          where: { id: invoice.subscriptionId },
          data: {
            status: status === "cancelled" ? "cancelled" : "expired",
          },
        });
      }

      return { updatedInvoice, updatedSubscription };
    });

    // Audit Log
    await logActivity(invoice.subscription.userId, "ADMIN_UPDATE_INVOICE", {
      invoiceId: invoice.id,
      midtransOrderId: invoice.midtransOrderId,
      oldStatus: invoice.status,
      newStatus: status,
      updatedBy: adminCheck.user.email,
    });

    return successResponse({
      message: `Status invoice berhasil diperbarui menjadi '${status}'`,
      invoice: result.updatedInvoice,
      subscription: result.updatedSubscription,
    });
  } catch (error) {
    console.error("PATCH /api/admin/invoices/[id] error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui status invoice", 500);
  }
}
