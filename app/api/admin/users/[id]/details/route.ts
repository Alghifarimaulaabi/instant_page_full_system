import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        emailVerified: true,
        leadNotifEnabled: true,
        createdAt: true,
        _count: {
          select: {
            sites: true,
          },
        },
        subscriptions: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "Pengguna tidak ditemukan", 404);
    }

    // Get all invoices associated with user's subscriptions
    const subscriptionIds = user.subscriptions.map((s) => s.id);
    const invoices = subscriptionIds.length > 0
      ? await prisma.invoice.findMany({
          where: {
            subscriptionId: { in: subscriptionIds },
          },
          include: {
            subscription: {
              select: {
                plan: true,
                status: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        })
      : [];

    return successResponse({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
        leadNotifEnabled: user.leadNotifEnabled,
        createdAt: user.createdAt,
        sitesCount: user._count.sites,
      },
      subscriptions: user.subscriptions,
      invoices,
    });
  } catch (error) {
    console.error("GET /api/admin/users/[id]/details error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil detail pengguna", 500);
  }
}
