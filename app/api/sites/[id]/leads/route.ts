import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    const leads = await prisma.lead.findMany({
      where: { siteId: id },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(leads);
  } catch (error) {
    console.error("GET /api/sites/:id/leads error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data leads", 500);
  }
}
