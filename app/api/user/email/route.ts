import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const updateEmailSchema = z.object({
  newEmail: z.string().email("Format email tidak valid"),
});

// PATCH /api/user/email - Update user email
export async function PATCH(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const body = await req.json();
    const validation = updateEmailSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400
      );
    }

    const { newEmail } = validation.data;
    const normalizedEmail = newEmail.toLowerCase().trim();

    // Cek apakah email baru sama dengan email saat ini
    if (normalizedEmail === session.user.email) {
      return errorResponse("SAME_EMAIL", "Email baru sama dengan email saat ini", 400);
    }

    // Cek ketersediaan email
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return errorResponse("EMAIL_EXISTS", "Email sudah digunakan oleh akun lain", 409);
    }

    const oldEmail = session.user.email;

    await prisma.user.update({
      where: { id: session.user.id },
      data: { email: normalizedEmail },
    });

    await logActivity(session.user.id, "CHANGE_EMAIL", {
      oldEmail,
      newEmail: normalizedEmail,
    });

    return successResponse({ email: normalizedEmail });
  } catch (error) {
    console.error("PATCH /api/user/email error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memperbarui email", 500);
  }
}
