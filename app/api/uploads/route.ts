import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { uploadFile } from "@/lib/storage";
import { logActivity } from "@/lib/activity-logger";
import { checkStorageQuota } from "@/lib/domain/plans";
import {
  MAX_SERVER_UPLOAD_SIZE,
  detectImageMimeFromBuffer,
  isAllowedUploadMimeType,
  resolveUploadMimeType,
} from "@/lib/upload-constants";

const MAX_SIZE = MAX_SERVER_UPLOAD_SIZE;

export async function POST(req: NextRequest) {
  try {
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

    const mime = resolveUploadMimeType(file.type, file.name);
    if (!isAllowedUploadMimeType(mime)) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "UNSUPPORTED_TYPE", message: "Tipe file tidak didukung (gunakan PNG, JPG, WEBP, GIF)" } },
        { status: 400 }
      );
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "FILE_TOO_LARGE", message: "Ukuran file maksimal 5MB per upload" } },
        { status: 400 }
      );
    }

    // Validasi kuota penyimpanan media user (berdasarkan paket langganan)
    const storageQuota = await checkStorageQuota(session.user.id, file.size);
    if (!storageQuota.allowed) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "STORAGE_QUOTA_EXCEEDED",
            message: `Kuota penyimpanan media Anda (${storageQuota.limitMb} MB) telah penuh. Silakan upgrade paket untuk kapasitas lebih besar.`,
          },
        },
        { status: 403 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detectedMime = detectImageMimeFromBuffer(buffer);
    if (!detectedMime || !isAllowedUploadMimeType(detectedMime)) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "UNSUPPORTED_TYPE", message: "Konten file bukan gambar yang valid (gunakan PNG, JPG, WEBP, GIF)" } },
        { status: 400 }
      );
    }

    const { filename, url } = await uploadFile(buffer, detectedMime, file.name);

    // Save to Media table if valid site is found
    try {
      const isUuid = (str: string | null | undefined): boolean => {
        if (!str) return false;
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
      };

      let targetSiteId: string | null = null;
      if (siteId && isUuid(siteId)) {
        const site = await prisma.site.findFirst({ where: { id: siteId, userId: session.user.id } });
        if (site) targetSiteId = site.id;
      }
      if (!targetSiteId) {
        const anySite = await prisma.site.findFirst({
          where: { userId: session.user.id },
          orderBy: { updatedAt: "desc" },
        });
        if (anySite) targetSiteId = anySite.id;
      }

      if (targetSiteId) {
        const media = await prisma.media.create({
          data: {
            siteId: targetSiteId,
            filename,
            originalName: file.name,
            url,
            mimeType: detectedMime,
            size: file.size,
          },
        });

        try {
          await logActivity(session.user.id, "UPLOAD_MEDIA", {
            mediaId: media.id,
            siteId: targetSiteId,
            filename: media.filename,
          });
        } catch {}

        return NextResponse.json(
          { success: true, data: { id: media.id, url: media.url, filename: media.filename } },
          { status: 200 }
        );
      }
    } catch (dbErr) {
      console.warn("Media DB record creation skipped/failed:", dbErr);
    }

    return NextResponse.json({ success: true, data: { url, filename } }, { status: 200 });
  } catch (error: unknown) {
    console.error("Upload API route error:", error);
    const message = error instanceof Error ? error.message : "Gagal memproses upload gambar";
    return NextResponse.json(
      {
        success: false,
        data: null,
        error: {
          code: "SERVER_ERROR",
          message,
        },
      },
      { status: 500 }
    );
  }
}