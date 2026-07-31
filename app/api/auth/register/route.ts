import { NextRequest } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const registerSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  name: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = registerSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Input tidak valid",
        400,
        validation.error.format()
      );
    }

    const { email, password, name } = validation.data;
    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return errorResponse(
        "EMAIL_EXISTS",
        "Email sudah terdaftar. Silakan gunakan email lain atau login.",
        409
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        name: name?.trim() || null,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    await logActivity(user.id, "REGISTER_SUCCESS", { email: user.email });

    return successResponse(user, 201);
  } catch (error) {
    console.error("Register Error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Terjadi kesalahan saat memproses pendaftaran",
      500
    );
  }
}
