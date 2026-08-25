// app/api/uploads/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { logActivity } from "@/lib/activity-logger";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
];

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Silakan login terlebih dahulu" } },
      { status: 401 }
    );
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const siteId = formData.get("siteId") as string | null;

  if (!file) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "BAD_REQUEST", message: "File gambar wajib disertakan" } },
      { status: 400 }
    );
  }
  if (!ALLOWED_MIME.includes(file.type)) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNSUPPORTED_TYPE", message: "Tipe file tidak didukung (gunakan PNG, JPG, WEBP, GIF, SVG)" } },
      { status: 400 }
    );
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "FILE_TOO_LARGE", message: "Ukuran file maksimal 5MB" } },
      { status: 400 }
    );
  }

  // Resolve target site
  let targetSite = null;
  if (siteId) {
    targetSite = await prisma.site.findFirst({ where: { id: siteId, userId: session.user.id } });
  }
  if (!targetSite) {
    targetSite = await prisma.site.findFirst({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
    });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const { filename, url } = await uploadToCloudinary(buffer, file.type, file.name);

  if (targetSite) {
    const media = await prisma.media.create({
      data: {
        siteId: targetSite.id,
        filename,
        originalName: file.name,
        url,
        mimeType: file.type,
        size: file.size,
      },
    });

    try {
      await logActivity(session.user.id, "UPLOAD_MEDIA", {
        mediaId: media.id,
        siteId: targetSite.id,
        filename: media.filename,
      });
    } catch (e) {
      // ignore logging errors
    }

    return NextResponse.json({ success: true, data: { id: media.id, url: media.url, filename: media.filename } }, { status: 200 });
  }

  return NextResponse.json({ success: true, data: { url, filename } }, { status: 200 });
}