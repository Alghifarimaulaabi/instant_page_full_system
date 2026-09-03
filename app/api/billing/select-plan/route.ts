import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import {
  getPlanConfig,
  normalizePlanId,
  canUserUseTrial,
  calculateTrialPeriodEnd,
} from "@/lib/domain/plans";
import { createSnapTransaction } from "@/lib/midtrans";
import { logActivity } from "@/lib/activity-logger";
import { z } from "zod";

const selectPlanSchema = z.object({
  plan: z.enum(["free", "starter", "growth", "pro", "enterprise"], {
    message: "Paket yang valid adalah 'free', 'starter', 'growth', 'pro', atau 'enterprise'",
  }),
  isTrial: z.boolean().optional(),
  finishUrl: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id || !session?.user?.email) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const userId = session.user.id;
    const body = await req.json().catch(() => ({}));
    const parsed = selectPlanSchema.safeParse(body);

    if (!parsed.success) {
      const issueMsg = parsed.error.issues?.[0]?.message || "Pilihan paket tidak valid";
      return errorResponse("BAD_REQUEST", issueMsg, 400);
    }

    const { plan: requestedPlan, isTrial, finishUrl } = parsed.data;
    const normalizedPlan = normalizePlanId(requestedPlan);
    const planConfig = getPlanConfig(normalizedPlan);

    // =========================================================================
    // 1. ALUR PAKET FREE -> Langsung ACTIVE
    // =========================================================================
    if (normalizedPlan === "free") {
      // Nonaktifkan subscription aktif/trialing sebelumnya jika ada
      await prisma.subscription.updateMany({
        where: {
          userId,
          status: { in: ["active", "trialing", "ACTIVE", "TRIALING"] },
        },
        data: { status: "expired" },
      });

      const subscription = await prisma.subscription.create({
        data: {
          userId,
          plan: "free",
          status: "active",
          currentPeriodEnd: null,
          trialStartedAt: null,
          trialEndsAt: null,
        },
      });

      await logActivity(userId, "PLAN_SELECTED_FREE", {
        plan: "free",
        subscriptionId: subscription.id,
      });

      return successResponse({
        plan: planConfig,
        status: "active",
        redirectUrl: "/dashboard",
        message: "Paket Free berhasil diaktifkan.",
      });
    }

    // =========================================================================
    // 2. ALUR PRO + FREE TRIAL -> TRIALING
    // =========================================================================
    if (isTrial) {
      if (!planConfig.supportsTrial) {
        return errorResponse(
          "TRIAL_NOT_SUPPORTED",
          `Paket ${planConfig.name} tidak mendukung Free Trial.`,
          400
        );
      }

      // Validasi Server: Pastikan user belum pernah memakai trial
      const isEligibleForTrial = await canUserUseTrial(userId);
      if (!isEligibleForTrial) {
        return errorResponse(
          "TRIAL_ALREADY_USED",
          "Anda sudah pernah menggunakan Free Trial sebelumnya. Silakan pilih paket berbayar atau paket Free.",
          400
        );
      }

      // Nonaktifkan subscription aktif sebelumnya
      await prisma.subscription.updateMany({
        where: {
          userId,
          status: { in: ["active", "trialing", "ACTIVE", "TRIALING"] },
        },
        data: { status: "expired" },
      });

      const now = new Date();
      const trialEndsAt = calculateTrialPeriodEnd(now);

      const subscription = await prisma.subscription.create({
        data: {
          userId,
          plan: normalizedPlan,
          status: "trialing",
          trialStartedAt: now,
          trialEndsAt,
          currentPeriodEnd: trialEndsAt,
        },
      });

      await logActivity(userId, "TRIAL_STARTED", {
        plan: normalizedPlan,
        subscriptionId: subscription.id,
        trialStartedAt: now,
        trialEndsAt,
      });

      return successResponse({
        plan: planConfig,
        status: "trialing",
        trialStartedAt: now,
        trialEndsAt,
        redirectUrl: "/dashboard",
        message: `Free Trial ${planConfig.name} berhasil diaktifkan hingga ${trialEndsAt.toLocaleDateString("id-ID")}.`,
      });
    }

    // =========================================================================
    // 3. ALUR ENTERPRISE -> Kontak Sales / Flow Khusus
    // =========================================================================
    if (normalizedPlan === "enterprise") {
      await logActivity(userId, "ENTERPRISE_INQUIRY", {
        plan: "enterprise",
      });

      return successResponse({
        plan: planConfig,
        status: "enterprise",
        contactUrl: "https://wa.me/6281234567890?text=Halo%20saya%20tertarik%20dengan%20paket%20Enterprise%20Instanpage",
        message: "Silakan hubungi tim sales kami untuk paket Enterprise.",
      });
    }

    // =========================================================================
    // 4. ALUR PAKET BERBAYAR (STARTER / GROWTH / PRO) -> PENDING -> Checkout
    // =========================================================================
    // Ambil/Buat Subscription ber-status 'pending'
    let subscription = await prisma.subscription.findFirst({
      where: {
        userId,
        plan: normalizedPlan,
        status: "pending",
      },
    });

    if (!subscription) {
      subscription = await prisma.subscription.create({
        data: {
          userId,
          plan: normalizedPlan,
          status: "pending",
        },
      });
    }

    // Generate ID Order Unik
    const midtransOrderId = `INV-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    // Buat record Invoice di database dengan status 'pending'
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
      finishUrl: finishUrl || (originUrl ? `${originUrl}/dashboard/billing?status=success` : undefined),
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

    await logActivity(userId, "CHECKOUT_INITIATED", {
      plan: normalizedPlan,
      orderId: midtransOrderId,
      amount: planConfig.price,
    });

    return successResponse({
      plan: planConfig,
      status: "pending",
      snapToken,
      snapUrl,
      orderId: midtransOrderId,
      amount: planConfig.price,
    });
  } catch (error: unknown) {
    console.error("[POST_SELECT_PLAN_ERROR]", error);
    const msg = error instanceof Error ? error.message : "Gagal memproses pemilihan paket";
    return errorResponse("INTERNAL_ERROR", msg, 500);
  }
}

