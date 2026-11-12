export const MAX_SERVER_UPLOAD_SIZE = 5 * 1024 * 1024; // 5 MB (Server / MinIO / Local)
export const MAX_DIRECT_UPLOAD_SIZE = 10 * 1024 * 1024; // 10 MB (Direct Cloudinary Signed Upload)

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
] as const;

const EXTENSION_TO_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export function resolveUploadMimeType(mimeType?: string | null, filename?: string | null): string {
  const normalized = (mimeType || "").trim().toLowerCase();
  if (normalized === "image/pjpeg") return "image/jpeg";
  if (normalized) return normalized;

  const lowerName = (filename || "").trim().toLowerCase();
  const dotIdx = lowerName.lastIndexOf(".");
  if (dotIdx >= 0) {
    const ext = lowerName.slice(dotIdx);
    if (EXTENSION_TO_MIME[ext]) {
      return EXTENSION_TO_MIME[ext];
    }
  }

  return "image/jpeg";
}

export function isAllowedUploadMimeType(mimeType?: string | null): boolean {
  if (!mimeType) return false;
  return (ALLOWED_UPLOAD_MIME_TYPES as readonly string[]).includes(mimeType.trim().toLowerCase());
}
