import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

// GET /api/activity-logs
// User biasa: riwayat aktivitas miliknya sendiri
// Superadmin dengan ?all=true: riwayat seluruh pengguna
export async function GET(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const { searchParams } = new URL(req.url);
    const showAll = searchParams.get("all") === "true";
    const role = (session.user as { role?: string }).role;

    const where = showAll && role === "superadmin"
      ? {}
      : { userId: session.user.id };

    const logs = await prisma.activityLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    return successResponse(logs);
  } catch (error) {
    console.error("GET /api/activity-logs error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil riwayat aktivitas", 500);
  }
}
