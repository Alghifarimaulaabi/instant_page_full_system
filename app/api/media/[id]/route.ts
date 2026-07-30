// app/api/media/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { deleteFromMinio } from "@/lib/minio";

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, data: null, error: { code: "UNAUTHORIZED", message: "Login dulu" } }, { status: 401 });
  }

  // join lewat Site untuk validasi kepemilikan (Media tidak punya userId langsung)
  const media = await prisma.media.findUnique({ where: { id: params.id }, include: { site: true } });
  if (!media || media.site.userId !== session.user.id) {
    return NextResponse.json({ success: false, data: null, error: { code: "NOT_FOUND", message: "Media tidak ditemukan" } }, { status: 404 });
  }

  await deleteFromMinio(media.filename);
  await prisma.media.delete({ where: { id: params.id } });

  return NextResponse.json({ success: true, data: { id: params.id, deleted: true } });
}