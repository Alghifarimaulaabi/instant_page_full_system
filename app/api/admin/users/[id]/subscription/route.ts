import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";
import { normalizePlanId, calculateSubscriptionPeriodEnd } from "@/lib/domain/plans";
import { revalidateUserSitesCache } from "@/lib/cache-revalidation";

const validPlans = ["starter", "growth", "pro", "business", "enterprise", "Starter", "Growth", "Pro", "Business", "Enterprise"];

const updateSubscriptionSchema = z.object({
  plan: z.string().refine(
    (val) => validPlans.map(p => p.toLowerCase()).includes(val.trim().toLowerCase()),
    { message: "Paket harus 'Starter', 'Growth', atau 'Pro'" }
  ),
  status: z.enum(["active", "expired", "cancelled"], {
    error: () => ({ message: "Status harus 'active', 'expired', atau 'cancelled'" }),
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

    const { id: userId } = await params;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "Pengguna tidak ditemukan", 404);
    }

    const body = await req.json();
    const validation = updateSubscriptionSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400
      );
    }

    const { plan: rawPlan, status } = validation.data;
    const normalizedPlan = normalizePlanId(rawPlan);

    // Search for existing subscription
    const existingSub = await prisma.subscription.findFirst({
      where: { userId },
      orderBy: [
        { updatedAt: "desc" },
        { createdAt: "desc" },
      ],
    });

    // Determine currentPeriodEnd
    let currentPeriodEnd: Date | null = null;
    if (status === "active") {
      currentPeriodEnd = calculateSubscriptionPeriodEnd(new Date(), normalizedPlan);
    } else {
      currentPeriodEnd = new Date();
    }

    let updatedSub;
    if (existingSub) {
      updatedSub = await prisma.subscription.update({
        where: { id: existingSub.id },
        data: {
          plan: normalizedPlan,
          status,
          currentPeriodEnd,
          updatedAt: new Date(),
        },
      });
    } else {
      // Create new subscription if none exists
      updatedSub = await prisma.subscription.create({
        data: {
          userId,
          plan: normalizedPlan,
          status,
          currentPeriodEnd,
        },
      });
    }

    // Nonaktifkan subscription active lama lainnya milik user jika status diubah ke active
    if (status === "active") {
      await prisma.subscription.updateMany({
        where: {
          userId,
          id: { not: updatedSub.id },
          status: "active",
        },
        data: { status: "expired" },
      });
    }

    // Audit Log
    await logActivity(userId, "ADMIN_UPDATE_SUBSCRIPTION", {
      plan: normalizedPlan,
      rawPlan,
      status,
      updatedBy: adminCheck.user.email,
      subscriptionId: updatedSub.id,
    });

    await revalidateUserSitesCache(userId);

    return successResponse({
      message: "Status langganan pengguna berhasil diperbarui",
      subscription: updatedSub,
    });
  } catch (error) {
    console.error("PATCH /api/admin/users/[id]/subscription error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui status langganan", 500);
  }
}
