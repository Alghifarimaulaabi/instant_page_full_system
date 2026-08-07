import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/domains/check?domain=<domain> - Caddy ask endpoint for On-Demand TLS
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const domain = searchParams.get("domain")?.toLowerCase().trim();

  if (!domain) {
    return new NextResponse("Domain parameter is required", { status: 400 });
  }

  try {
    const activeDomain = await prisma.customDomain.findFirst({
      where: {
        domain,
        status: "active",
      },
    });

    if (activeDomain) {
      return new NextResponse("Allowed", { status: 200 });
    }

    return new NextResponse("Not Allowed", { status: 404 });
  } catch (error) {
    console.error("GET /api/domains/check error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
