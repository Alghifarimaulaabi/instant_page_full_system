import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Login dulu" } },
      { status: 401 }
    );
  }

  const { id } = await params;

  const site = await prisma.site.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!site) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "NOT_FOUND", message: "Situs tidak ditemukan" } },
      { status: 404 }
    );
  }

  const media = await prisma.media.findMany({
    where: { siteId: id },
    orderBy: { uploadedAt: "desc" },
  });

  return NextResponse.json({ success: true, data: media, error: null, meta: {} });
}
