import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { id } = await params;
    const body = await req.json();
    const { role } = body;

    if (!role || !["user", "superadmin"].includes(role)) {
      return errorResponse("VALIDATION_ERROR", "Peran tidak valid. Harus 'user' atau 'superadmin'", 400);
    }

    // Prevent removing own superadmin role
    if (id === adminCheck.user.id && role !== "superadmin") {
      return errorResponse("FORBIDDEN", "Anda tidak dapat mengubah peran Anda sendiri", 403);
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return successResponse(updatedUser);
  } catch (error) {
    console.error("PATCH /api/admin/users/[id] error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui peran pengguna", 500);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { id } = await params;

    // Prevent deleting self
    if (id === adminCheck.user.id) {
      return errorResponse("FORBIDDEN", "Anda tidak dapat menghapus akun Anda sendiri", 403);
    }

    await prisma.user.delete({
      where: { id },
    });

    return successResponse({ message: "Pengguna berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/admin/users/[id] error:", error);
    return errorResponse("SERVER_ERROR", "Gagal menghapus pengguna", 500);
  }
}
