import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { deleteFromCloudinary } from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function DELETE(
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

  // Cek kepemilikan lewat relasi Media -> Site -> User (bukan cuma cek Media.id)
  const media = await prisma.media.findFirst({
    where: { id, site: { userId: session.user.id } },
  });
  if (!media) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "NOT_FOUND", message: "Media tidak ditemukan" } },
      { status: 404 }
    );
  }

  // media.filename sekarang berisi Cloudinary public_id
  await deleteFromCloudinary(media.filename);
  await prisma.media.delete({ where: { id: media.id } });

  return NextResponse.json({ success: true, data: { deleted: true }, error: null, meta: {} });
}
