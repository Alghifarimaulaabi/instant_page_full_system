import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getPlanConfig } from "@/lib/domain/plans";
import { createSnapTransaction } from "@/lib/midtrans";
import { logActivity } from "@/lib/activity-logger";
import { z } from "zod";

const checkoutSchema = z.object({
  plan: z.enum(["starter", "growth", "pro"], {
    message: "Paket berbayar yang valid adalah 'starter', 'growth', atau 'pro'",
  }),
  finishUrl: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id || !session?.user?.email) {
      return errorResponse("UNAUTHORIZED", "Sesi tidak valid", 401);
    }

    // Verifikasi user benar-benar ada di DB (mencegah FK violation jika JWT stale)
    const dbUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true },
    });
    if (!dbUser) {
      return errorResponse("UNAUTHORIZED", "Akun tidak ditemukan. Silakan login ulang.", 401);
    }

    const body = await req.json().catch(() => ({}));
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      const issueMsg = parsed.error.issues?.[0]?.message || "Paket tidak valid";
      return errorResponse("BAD_REQUEST", issueMsg, 400);
    }

    const selectedPlanId = parsed.data.plan;
    const planConfig = getPlanConfig(selectedPlanId);

    // Ambil/Buat Subscription ber-status 'pending'
    let subscription = await prisma.subscription.findFirst({
      where: {
        userId: session.user.id,
        plan: selectedPlanId,
        status: "pending",
      },
    });

    if (!subscription) {
      subscription = await prisma.subscription.create({
        data: {
          userId: session.user.id,
          plan: selectedPlanId,
          status: "pending",
        },
      });
    }

    // Generate ID Order Unik
    const midtransOrderId = `INV-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    // Buat record Invoice di database
    const invoice = await prisma.invoice.create({
      data: {
        subscriptionId: subscription.id,
        midtransOrderId,
        amount: planConfig.price,
        status: "pending",
      },
    });

    const originHeader = req.headers.get("origin") || req.headers.get("referer");
    let originUrl: string | undefined;
    if (originHeader) {
      try {
        originUrl = new URL(originHeader).origin;
      } catch {
        /* ignore invalid url */
      }
    }

    // Panggil Midtrans Snap SDK untuk membuat token transaksi
    const { snapToken, snapUrl } = await createSnapTransaction({
      orderId: midtransOrderId,
      amount: planConfig.price,
      customerName: session.user.name || session.user.email,
      customerEmail: session.user.email,
      originUrl,
      finishUrl: parsed.data.finishUrl,
      itemDetails: [
        {
          id: planConfig.id,
          price: planConfig.price,
          quantity: 1,
          name: `Langganan Instanpage Paket ${planConfig.name}`,
        },
      ],
    });

    // Simpan token & url ke database
    await prisma.invoice.update({
      where: { id: invoice.id },
      data: { snapToken, snapUrl },
    });

    // Catat log aktivitas
    await logActivity(session.user.id, "CHECKOUT_INITIATED", {
      plan: selectedPlanId,
      orderId: midtransOrderId,
      amount: planConfig.price,
    });

    return successResponse({
      snapToken,
      snapUrl,
      orderId: midtransOrderId,
      amount: planConfig.price,
      plan: planConfig,
    });
  } catch (error: unknown) {
    console.error("[POST_CHECKOUT_ERROR]", error);
    return errorResponse(
      "INTERNAL_ERROR",
      error instanceof Error ? error.message : "Gagal membuat token pembayaran",
      500
    );
  }
}
