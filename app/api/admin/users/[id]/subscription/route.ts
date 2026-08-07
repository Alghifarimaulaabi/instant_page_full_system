import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const updateSubscriptionSchema = z.object({
  plan: z.enum(["Starter", "Pro", "Business"], {
    errorMap: () => ({ message: "Paket harus 'Starter', 'Pro', atau 'Business'" }),
  }),
  status: z.enum(["active", "expired", "cancelled"], {
    errorMap: () => ({ message: "Status harus 'active', 'expired', atau 'cancelled'" }),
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

    const { plan, status } = validation.data;

    // Search for existing subscription
    const existingSub = await prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    let updatedSub;
    if (existingSub) {
      updatedSub = await prisma.subscription.update({
        where: { id: existingSub.id },
        data: {
          plan,
          status,
          updatedAt: new Date(),
        },
      });
    } else {
      // Create new subscription if none exists
      updatedSub = await prisma.subscription.create({
        data: {
          userId,
          plan,
          status,
        },
      });
    }

    // Audit Log
    await logActivity(userId, "ADMIN_UPDATE_SUBSCRIPTION", {
      plan,
      status,
      updatedBy: adminCheck.user.email,
      subscriptionId: updatedSub.id,
    });

    return successResponse({
      message: "Status langganan pengguna berhasil diperbarui",
      subscription: updatedSub,
    });
  } catch (error) {
    console.error("PATCH /api/admin/users/[id]/subscription error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui status langganan", 500);
  }
}
