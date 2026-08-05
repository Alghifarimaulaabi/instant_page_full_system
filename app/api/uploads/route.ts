// app/api/uploads/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth"; // sesuaikan import Auth.js v5 kalian
import { prisma } from "@/lib/prisma";
import { uploadToMinio } from "@/lib/minio";
import { logActivity } from "@/lib/activity-logger";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB — belum ada di dokumen, ini asumsi wajar; catat di backlog.md kalau mau resmikan
const ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, data: null, error: { code: "UNAUTHORIZED", message: "Login dulu" } }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const siteId = formData.get("siteId") as string | null;

  if (!file || !siteId) {
    return NextResponse.json({ success: false, data: null, error: { code: "BAD_REQUEST", message: "file & siteId wajib" } }, { status: 400 });
  }
  if (!ALLOWED_MIME.includes(file.type)) {
    return NextResponse.json({ success: false, data: null, error: { code: "UNSUPPORTED_TYPE", message: "Tipe file tidak didukung" } }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ success: false, data: null, error: { code: "FILE_TOO_LARGE", message: "Maks 5MB" } }, { status: 400 });
  }

  // cek kepemilikan situs (NFR-2: otorisasi per-request)
  const site = await prisma.site.findFirst({ where: { id: siteId, userId: session.user.id } });
  if (!site) {
    return NextResponse.json({ success: false, data: null, error: { code: "NOT_FOUND", message: "Situs tidak ditemukan" } }, { status: 404 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const { filename, url } = await uploadToMinio(buffer, file.type, file.name);

  const media = await prisma.media.create({
    data: {
      siteId,
      filename,
      originalName: file.name,
      url,
      mimeType: file.type,
      size: file.size,
    },
  });

  await logActivity(session.user.id, "UPLOAD_MEDIA", {
    mediaId: media.id,
    siteId,
    filename: media.filename,
  });

  return NextResponse.json({ success: true, data: { id: media.id, url: media.url, filename: media.filename } }, { status: 200 });
}