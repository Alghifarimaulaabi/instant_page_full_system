import {
  MAX_DIRECT_UPLOAD_SIZE,
  isAllowedUploadMimeType,
  resolveUploadMimeType,
} from "@/lib/upload-constants";

export interface UploadedImageResult {
  id?: string;
  url: string;
  filename: string;
}

interface SignatureResponseData {
  mode: "cloudinary-direct" | "server";
  provider?: string;
  uploadUrl: string;
  cloudName?: string;
  apiKey?: string;
  timestamp?: number;
  signature?: string;
  publicId?: string;
  folder?: string;
}

function maskApiKey(apiKey?: string): string {
  if (!apiKey) return "(kosong)";
  if (apiKey.length <= 7) return "***";
  return `${apiKey.slice(0, 4)}***${apiKey.slice(-3)}`;
}

function formatCloudinaryUploadError(
  status: number,
  cldMessage: string | undefined,
  directive: SignatureResponseData
): string {
  if (!cldMessage) {
    return `Cloudinary upload gagal (Status ${status})`;
  }

  const lower = cldMessage.toLowerCase();
  if (
    status === 403 &&
    (lower.includes("missing permissions") || lower.includes('actions=["create"]'))
  ) {
    const cloudLabel = directive.cloudName || "(tidak diketahui)";
    const keyLabel = maskApiKey(directive.apiKey);
    return (
      `Cloudinary upload gagal: ${cldMessage}\n\n` +
      `Kredensial aktif: Cloud Name = "${cloudLabel}", API Key = "${keyLabel}".\n` +
      `Cara mengatasi:\n` +
      `1. Buka Cloudinary Console -> Settings (ikon gir) -> API Keys pada Product Environment "${cloudLabel}".\n` +
      `2. Cek API Key "${keyLabel}" lalu pastikan kolom Role diisi "Master Admin" (di Cloudinary, API Key baru default-nya tanpa role sehingga ditolak saat upload / "create").\n` +
      `3. Pastikan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET di Vercel berasal dari Product Environment yang sama (jika mengubah env di Vercel, lakukan Redeploy).`
    );
  }

  return `Cloudinary upload gagal: ${cldMessage}`;
}

function buildServerErrorMessage(
  res: Response,
  json: { error?: { message?: string } } | null,
  fallbackPrefix: string
): string {
  if (json?.error?.message) return String(json.error.message);
  if (res.status === 413) {
    return "Ukuran file melebihi batas request server (413). Pastikan Cloudinary Direct Upload aktif atau kompres gambar Anda.";
  }
  return `${fallbackPrefix} (Status ${res.status}: ${res.statusText || "Server error"})`;
}

/**
 * Uploads an image file reliably across both Vercel (Cloudinary direct signed upload,
 * bypassing Vercel's 4.5 MB request body limit) and local/MinIO environments (/api/uploads).
 */
export async function uploadImageFile(file: File, siteId?: string): Promise<UploadedImageResult> {
  if (!file) {
    throw new Error("File gambar wajib dipilih");
  }

  const resolvedMime = resolveUploadMimeType(file.type, file.name);
  if (!isAllowedUploadMimeType(resolvedMime)) {
    throw new Error("Tipe file tidak didukung (gunakan PNG, JPG, WEBP, GIF, SVG)");
  }

  if (file.size <= 0) {
    throw new Error("File gambar kosong");
  }

  if (file.size > MAX_DIRECT_UPLOAD_SIZE) {
    throw new Error("Ukuran file maksimal 10MB per upload");
  }

  // Step 1: Request signed upload metadata (or server upload fallback directive)
  const sigRes = await fetch("/api/uploads/signature", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filename: file.name || "image.jpg",
      mimeType: resolvedMime,
      size: file.size,
      siteId: siteId || undefined,
    }),
  });

  const sigJson = await sigRes.json().catch(() => null);
  if (!sigRes.ok || !sigJson?.success || !sigJson?.data) {
    throw new Error(buildServerErrorMessage(sigRes, sigJson, "Gagal menyiapkan upload"));
  }

  const directive = sigJson.data as SignatureResponseData;

  // Step 2a: Direct browser -> Cloudinary upload (bypasses Vercel 4.5 MB limit)
  if (directive.mode === "cloudinary-direct") {
    if (!directive.uploadUrl || !directive.apiKey || !directive.timestamp || !directive.signature || !directive.publicId) {
      throw new Error("Signature upload Cloudinary dari server tidak lengkap");
    }

    const cldForm = new FormData();
    cldForm.append("file", file);
    cldForm.append("api_key", directive.apiKey);
    cldForm.append("timestamp", String(directive.timestamp));
    cldForm.append("signature", directive.signature);
    cldForm.append("public_id", directive.publicId);
    if (directive.folder) {
      cldForm.append("folder", directive.folder);
    }

    const cldRes = await fetch(directive.uploadUrl, {
      method: "POST",
      body: cldForm,
    });
    const cldJson = await cldRes.json().catch(() => null);

    if (!cldRes.ok || !cldJson?.secure_url) {
      const cldMessage = cldJson?.error?.message;
      throw new Error(formatCloudinaryUploadError(cldRes.status, cldMessage, directive));
    }

    const uploadedPublicId: string = cldJson.public_id || (directive.folder ? `${directive.folder}/${directive.publicId}` : directive.publicId);
    const uploadedUrl: string = cldJson.secure_url || cldJson.url;
    const uploadedSize: number = typeof cldJson.bytes === "number" && cldJson.bytes > 0 ? cldJson.bytes : file.size;

    // Step 3: Persist Media record in database & enforce quota audit
    const completeRes = await fetch("/api/uploads/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteId: siteId || undefined,
        publicId: uploadedPublicId,
        url: uploadedUrl,
        originalName: file.name || "image.jpg",
        mimeType: resolvedMime,
        size: uploadedSize,
      }),
    });

    const completeJson = await completeRes.json().catch(() => null);
    if (!completeRes.ok || !completeJson?.success || !completeJson?.data?.url) {
      throw new Error(
        buildServerErrorMessage(completeRes, completeJson, "Gagal menyimpan data upload")
      );
    }

    return {
      id: completeJson.data.id,
      url: completeJson.data.url,
      filename: completeJson.data.filename || uploadedPublicId,
    };
  }

  // Step 2b: Server multipart upload (MinIO / Local dev)
  const form = new FormData();
  form.append("file", file);
  if (siteId) form.append("siteId", siteId);

  const serverRes = await fetch(directive.uploadUrl || "/api/uploads", {
    method: "POST",
    body: form,
  });
  const serverJson = await serverRes.json().catch(() => null);

  if (!serverRes.ok || !serverJson?.success || !serverJson?.data?.url) {
    throw new Error(buildServerErrorMessage(serverRes, serverJson, "Upload gagal"));
  }

  return {
    id: serverJson.data.id,
    url: serverJson.data.url,
    filename: serverJson.data.filename,
  };
}
