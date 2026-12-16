import { NextRequest } from "next/server";
import type { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET(req: NextRequest) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const role = searchParams.get("role") || "";

    const where: Prisma.UserWhereInput = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }

    if (role && role !== "all") {
      where.role = role;
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        createdAt: true,
        emailVerified: true,
        _count: {
          select: {
            sites: true,
          },
        },
        subscriptions: {
          select: {
            plan: true,
            status: true,
          },
          take: 1,
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 200,
    });

    const formattedUsers = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      phone: u.phone,
      createdAt: u.createdAt,
      emailVerified: u.emailVerified,
      sitesCount: u._count.sites,
      subscription: u.subscriptions[0] || { plan: "Starter", status: "active" },
    }));

    return successResponse(formattedUsers);
  } catch (error) {
    console.error("GET /api/admin/users error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil daftar pengguna", 500);
  }
}
