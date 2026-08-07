import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";

// GET /api/domains/resolve?domain=<domain> - Internal endpoint for middleware to resolve custom domain to slug
export async function GET(req: NextRequest) {
  // Opsional: Pastikan hanya dipanggil secara internal
  const secret = req.headers.get("x-internal-secret");
  if (secret !== (process.env.INTERNAL_API_SECRET || "dev-secret")) {
    return errorResponse("UNAUTHORIZED", "Unauthorized", 401);
  }

  const { searchParams } = new URL(req.url);
  const domain = searchParams.get("domain")?.toLowerCase().trim();

  if (!domain) {
    return errorResponse("INVALID_INPUT", "Domain parameter is required", 400);
  }

  try {
    const customDomain = await prisma.customDomain.findFirst({
      where: { domain, status: "active" },
      include: {
        site: {
          select: {
            slug: true,
            status: true,
          },
        },
      },
    });

    if (!customDomain || !customDomain.site || customDomain.site.status !== "published") {
      return errorResponse("NOT_FOUND", "Domain not found or site not published", 404);
    }

    return successResponse({ slug: customDomain.site.slug });
  } catch (error) {
    console.error("GET /api/domains/resolve error:", error);
    return errorResponse("SERVER_ERROR", "Internal Server Error", 500);
  }
}
