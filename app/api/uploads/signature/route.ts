import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { checkStorageQuota } from "@/lib/domain/plans";
import { createCloudinaryUploadSignature, getStorageProvider } from "@/lib/storage";
import {
  MAX_DIRECT_UPLOAD_SIZE,
  MAX_SERVER_UPLOAD_SIZE,
  isAllowedUploadMimeType,
  resolveUploadMimeType,
} from "@/lib/upload-constants";

const signatureRequestSchema = z.object({
  filename: z.string().trim().min(1, "Nama file wajib diisi").max(255),
  mimeType: z.string().trim().max(120).optional().default(""),
  size: z.number().int().positive("Ukuran file harus lebih dari 0 byte"),
  siteId: z.string().trim().optional().nullable(),
});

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
    const parsed = signatureRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "BAD_REQUEST",
            message: parsed.error.issues[0]?.message || "Metadata upload tidak valid",
          },
        },
        { status: 400 }
      );
    }

    const { filename, mimeType, size } = parsed.data;
    const resolvedMime = resolveUploadMimeType(mimeType, filename);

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

    const provider = getStorageProvider();
    const maxAllowedSize = provider === "cloudinary" ? MAX_DIRECT_UPLOAD_SIZE : MAX_SERVER_UPLOAD_SIZE;
    const maxMb = Math.round(maxAllowedSize / (1024 * 1024));

    if (size > maxAllowedSize) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "FILE_TOO_LARGE",
            message: `Ukuran file maksimal ${maxMb}MB per upload`,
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

    if (provider === "cloudinary") {
      const signed = createCloudinaryUploadSignature(filename);
      return NextResponse.json(
        {
          success: true,
          data: {
            mode: "cloudinary-direct" as const,
            provider,
            ...signed,
          },
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          mode: "server" as const,
          provider,
          uploadUrl: "/api/uploads",
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Upload signature route error:", error);
    const message =
      error instanceof Error ? error.message : "Gagal menyiapkan signature upload gambar";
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
