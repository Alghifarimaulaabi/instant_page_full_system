import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

// GET /api/user/settings - Get current notification settings
export async function GET(_req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return errorResponse("UNAUTHORIZED", "Sesi tidak valid", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      leadNotifEnabled: true,
      phone: true,
      name: true,
      email: true,
      passwordHash: true,
      deletionRequestedAt: true,
      accounts: { select: { provider: true } },
    },
  });

  if (!user) return errorResponse("NOT_FOUND", "User tidak ditemukan", 404);

  const { passwordHash, accounts, ...rest } = user;

  return successResponse({
    ...rest,
    hasPassword: !!passwordHash,
    authProviders: accounts.map((a) => a.provider),
  });
}

// PATCH /api/user/settings - Toggle notification or update settings
export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return errorResponse("UNAUTHORIZED", "Sesi tidak valid", 401);
  }

  const body = await req.json();
  const updateData: Record<string, unknown> = {};

  if (typeof body.leadNotifEnabled === "boolean") {
    updateData.leadNotifEnabled = body.leadNotifEnabled;
  }
  if (typeof body.phone === "string") {
    updateData.phone = body.phone;
  }
  if (typeof body.name === "string" && body.name.trim()) {
    updateData.name = body.name.trim();
  }

  if (Object.keys(updateData).length === 0) {
    return errorResponse("BAD_REQUEST", "Tidak ada data yang diperbarui", 400);
  }

  const updated = await prisma.user.update({
    where: { id: session.user.id },
    data: updateData,
    select: {
      leadNotifEnabled: true,
      phone: true,
      name: true,
      email: true,
      passwordHash: true,
      deletionRequestedAt: true,
      accounts: { select: { provider: true } },
    },
  });

  const { passwordHash, accounts, ...rest } = updated;

  return successResponse({
    ...rest,
    hasPassword: !!passwordHash,
    authProviders: accounts.map((a) => a.provider),
  });
}
