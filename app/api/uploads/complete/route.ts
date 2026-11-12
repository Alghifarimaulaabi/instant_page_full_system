import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/activity-logger";
import { checkStorageQuota } from "@/lib/domain/plans";
import { isValidCloudinaryAssetUrl } from "@/lib/storage";
import {
  MAX_DIRECT_UPLOAD_SIZE,
  isAllowedUploadMimeType,
  resolveUploadMimeType,
} from "@/lib/upload-constants";

const completeUploadSchema = z.object({
  siteId: z.string().trim().optional().nullable(),
  publicId: z.string().trim().min(1, "Public ID gambar wajib diisi").max(300),
  url: z.string().trim().url("URL gambar tidak valid"),
  originalName: z.string().trim().min(1, "Nama file asli wajib diisi").max(255),
  mimeType: z.string().trim().max(120).optional().default(""),
  size: z.number().int().positive("Ukuran file harus lebih dari 0 byte"),
});

function isUuid(str: string | null | undefined): boolean {
  if (!str) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Silakan login terlebih dahulu" } },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = completeUploadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "BAD_REQUEST",
            message: parsed.error.issues[0]?.message || "Data konfirmasi upload tidak valid",
          },
        },
        { status: 400 }
      );
    }

    const { siteId, publicId, url, originalName, mimeType, size } = parsed.data;

    if (!isValidCloudinaryAssetUrl(url)) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "INVALID_UPLOAD_URL",
            message: "URL aset Cloudinary tidak sesuai dengan konfigurasi cloud aktif",
          },
        },
        { status: 400 }
      );
    }

    const resolvedMime = resolveUploadMimeType(mimeType, originalName);
    if (!isAllowedUploadMimeType(resolvedMime)) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "UNSUPPORTED_TYPE",
            message: "Tipe file tidak didukung (gunakan PNG, JPG, WEBP, GIF, SVG)",
          },
        },
        { status: 400 }
      );
    }

    if (size > MAX_DIRECT_UPLOAD_SIZE) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "FILE_TOO_LARGE",
            message: "Ukuran file maksimal 10MB per upload",
          },
        },
        { status: 400 }
      );
    }

    const storageQuota = await checkStorageQuota(session.user.id, size);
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

    // Save to Media table if valid site is found
    try {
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
            filename: publicId,
            originalName,
            url,
            mimeType: resolvedMime,
            size,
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

    return NextResponse.json(
      { success: true, data: { url, filename: publicId } },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Complete upload route error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menyimpan metadata upload gambar";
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
