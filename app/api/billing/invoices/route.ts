import type { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET(req?: NextRequest) {
  void req;
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const invoices = await prisma.invoice.findMany({
      where: {
        subscription: {
          userId: session.user.id,
        },
      },
      include: {
        subscription: {
          select: {
            plan: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return successResponse(
      invoices.map((inv) => ({
        id: inv.id,
        midtransOrderId: inv.midtransOrderId,
        plan: inv.subscription.plan,
        amount: inv.amount,
        status: inv.status,
        snapToken: inv.snapToken,
        snapUrl: inv.snapUrl,
        paidAt: inv.paidAt,
        createdAt: inv.createdAt,
      }))
    );
  } catch (error: unknown) {
    console.error("[GET_BILLING_INVOICES_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil riwayat invoice", 500);
  }
}

