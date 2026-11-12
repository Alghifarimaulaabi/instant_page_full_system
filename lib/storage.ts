// lib/storage.ts
// Unified storage manager supporting Cloudinary Signed Upload (Vercel/Production), MinIO (Local/VPS), and Local filesystem fallback.

import { v2 as cloudinary } from "cloudinary";
import * as Minio from "minio";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";

export type StorageProvider = "cloudinary" | "minio" | "local";

export interface StorageUploadResult {
  filename: string;
  url: string;
}

/**
 * Checks if the current environment is running on a serverless platform (e.g. Vercel, AWS Lambda)
 * where the local filesystem (/var/task) is read-only.
 */
export function isServerlessEnvironment(): boolean {
  return Boolean(
    process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.LAMBDA_TASK_ROOT ||
    process.env.NETLIFY
  );
}

/**
 * Sanitizes and extracts Cloudinary credentials from either individual env vars or CLOUDINARY_URL.
 * Supports multiple environment variable conventions and cleans up quotes/whitespace.
 */
export function getCleanCloudinaryCredentials(): {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
} {
  const sanitize = (val?: string) => {
    if (!val) return "";
    let clean = val.trim();
    if (
      (clean.startsWith('"') && clean.endsWith('"')) ||
      (clean.startsWith("'") && clean.endsWith("'"))
    ) {
      clean = clean.slice(1, -1).trim();
    }
    return clean;
  };

  const cloudinaryUrl =
    sanitize(process.env.CLOUDINARY_URL) ||
    sanitize(process.env.NEXT_PUBLIC_CLOUDINARY_URL);

  let cloudName =
    sanitize(process.env.CLOUDINARY_CLOUD_NAME) ||
    sanitize(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) ||
    sanitize(process.env.CLOUDINARY_NAME);
  let apiKey =
    sanitize(process.env.CLOUDINARY_API_KEY) ||
    sanitize(process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY);
  let apiSecret =
    sanitize(process.env.CLOUDINARY_API_SECRET) ||
    sanitize(process.env.CLOUDINARY_SECRET);

  // If CLOUDINARY_URL is provided, extract credentials from it (takes precedence as coherent set)
  // Format: cloudinary://<api_key>:<api_secret>@<cloud_name>
  if (cloudinaryUrl && cloudinaryUrl.startsWith("cloudinary://")) {
    try {
      const match = cloudinaryUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
      if (match) {
        apiKey = match[1].trim();
        apiSecret = match[2].trim();
        cloudName = match[3].trim();
      }
    } catch {}
  }

  // If user accidentally pasted the full CLOUDINARY_URL into CLOUDINARY_CLOUD_NAME or CLOUDINARY_API_KEY
  if (cloudName && cloudName.startsWith("cloudinary://")) {
    const match = cloudName.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (match) {
      apiKey = match[1].trim();
      apiSecret = match[2].trim();
      cloudName = match[3].trim();
    }
  }

  return { cloudName, apiKey, apiSecret };
}

/**
 * Determines which storage provider to use:
 * 1. If STORAGE_PROVIDER is explicitly set ("cloudinary" | "minio" | "local"), respect it.
 * 2. In Vercel / Serverless: DEFAULT TO "cloudinary".
 * 3. In Localhost / VPS: DEFAULT TO "minio" (with automatic fallback to local filesystem if MinIO is not running).
 */
export function getStorageProvider(): StorageProvider {
  // 1. Explicit override
  const explicit = process.env.STORAGE_PROVIDER?.toLowerCase().trim();
  if (explicit === "cloudinary" || explicit === "minio" || explicit === "local") {
    return explicit as StorageProvider;
  }

  // 2. In Serverless / Vercel -> Always Cloudinary (local disk is read-only)
  if (isServerlessEnvironment()) {
    return "cloudinary";
  }

  // 3. In Localhost / VPS -> Always default to MinIO
  return "minio";
}

// ─── Cloudinary Signed Upload Implementation ─────────────────────────────────

export interface CloudinaryDirectUploadSignature {
  uploadUrl: string;
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  publicId: string;
  folder: string;
}

function getCloudinaryFolder(): string {
  return (process.env.CLOUDINARY_FOLDER ?? "instanpage")
    .trim()
    .replace(/^["'/]+|["'/]+$/g, "");
}

function buildCloudinaryPublicId(originalName: string): string {
  const safeName = (originalName || "image")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 50) || "upload";
  return `${randomUUID()}-${safeName}`;
}

function configureCloudinary(): { cloudName: string; apiKey: string; apiSecret: string } {
  const { cloudName, apiKey, apiSecret } = getCleanCloudinaryCredentials();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Konfigurasi Cloudinary belum lengkap. Harap pastikan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET (atau CLOUDINARY_URL) sudah diatur di Environment Variables Vercel."
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return { cloudName, apiKey, apiSecret };
}

/**
 * Generates a short-lived signed upload payload so the browser can upload
 * directly to Cloudinary without routing large binaries through Vercel Serverless
 * (preventing 413 Payload Too Large errors). API secret never leaves the server.
 */
export function createCloudinaryUploadSignature(
  originalName: string
): CloudinaryDirectUploadSignature {
  const { cloudName, apiKey, apiSecret } = configureCloudinary();
  const folder = getCloudinaryFolder();
  const publicId = buildCloudinaryPublicId(originalName);
  const timestamp = Math.floor(Date.now() / 1000);

  const paramsToSign: Record<string, string | number> = {
    public_id: publicId,
    timestamp,
    ...(folder ? { folder } : {}),
  };

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    cloudName,
    apiKey,
    timestamp,
    signature,
    publicId,
    folder,
  };
}

/**
 * Verifies that a completed direct upload URL points to the configured Cloudinary cloud.
 */
export function isValidCloudinaryAssetUrl(url: string): boolean {
  const { cloudName } = getCleanCloudinaryCredentials();
  if (!url || !cloudName) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    if (parsed.hostname !== "res.cloudinary.com") return false;
    const expectedPrefix = `/${cloudName}/`;
    return parsed.pathname.startsWith(expectedPrefix);
  } catch {
    return false;
  }
}

/**
 * Upload buffer to Cloudinary using Signed Upload with the official Cloudinary SDK.
 * Kredensial (API Key & Secret) diproses 100% di server dan diinjeksi langsung ke options.
 */
export async function uploadToCloudinary(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  const { cloudName, apiKey, apiSecret } = configureCloudinary();

  const folder = getCloudinaryFolder();
  const publicId = buildCloudinaryPublicId(originalName);

  // Convert buffer to Data URI for official signed upload
  const base64Data = `data:${mimeType};base64,${file.toString("base64")}`;

  const uploadOptions: {
    cloud_name: string;
    api_key: string;
    api_secret: string;
    public_id: string;
    resource_type: "auto";
    overwrite: boolean;
    folder?: string;
  } = {
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    public_id: publicId,
    resource_type: "auto",
    overwrite: true,
  };

  if (folder) {
    uploadOptions.folder = folder;
  }

  try {
    const result = await cloudinary.uploader.upload(base64Data, uploadOptions);
    return {
      filename: result.public_id,
      url: result.secure_url || result.url,
    };
  } catch (uploadErr: unknown) {
    console.error("Cloudinary Signed Upload error:", uploadErr);

    const errObj = uploadErr as { message?: string; http_code?: number } | null;
    const rawMsg = errObj?.message || String(uploadErr);
    const httpCode = errObj?.http_code;

    const is403 =
      httpCode === 403 ||
      rawMsg.includes("403") ||
      rawMsg.toLowerCase().includes("signature") ||
      rawMsg.toLowerCase().includes("forbidden");

    if (is403) {
      const maskedKey = apiKey
        ? `${apiKey.slice(0, Math.min(4, apiKey.length))}***${apiKey.slice(-3)}`
        : "(kosong)";
      throw new Error(
        `Cloudinary Signed Upload gagal (403 Forbidden).\n` +
        `Respon Cloudinary: "${rawMsg}".\n` +
        `Kredensial terbaca: Cloud Name = "${cloudName}", API Key = "${maskedKey}".\n` +
        `Panduan perbaikan:\n` +
        `1. Di Cloudinary Console -> Settings -> API Keys, pastikan API Key di atas berstatus Active dan memiliki Role "Master Admin" (API Key baru Cloudinary default-nya dibuat tanpa role sehingga ditolak dengan "missing permissions (actions=[\"create\"])").\n` +
        `2. Pastikan Cloud Name, API Key, dan API Secret di Vercel berasal dari Product Environment yang sama.\n` +
        `3. Lakukan REDEPLOY di Vercel Dashboard setelah menyimpan Environment Variables agar perubahan aktif.`
      );
    }

    throw new Error(`Cloudinary Signed Upload gagal: ${rawMsg}`);
  }
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  try {
    // configureCloudinary() sets credentials via cloudinary.config() globally.
    // uploader.destroy() only accepts resource_type, type, and invalidate — no credential fields.
    configureCloudinary();
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (err) {
    console.warn("deleteFromCloudinary warning:", err);
  }
}

// ─── MinIO Implementation ───────────────────────────────────────────────────

let minioClientInstance: Minio.Client | null = null;
let minioBucketInitialized = false;

function getMinioClient(): { client: Minio.Client; bucket: string } {
  const rawEndpoint = process.env.MINIO_ENDPOINT || "localhost";
  const cleanEndpoint = rawEndpoint
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split(":")[0];

  const envPort = process.env.MINIO_PORT ? parseInt(process.env.MINIO_PORT, 10) : undefined;
  const useSSL = process.env.MINIO_USE_SSL === "true" || envPort === 443;
  const port = envPort || (useSSL ? 443 : 9000);

  const accessKey = (process.env.MINIO_ACCESS_KEY || process.env.MINIO_ROOT_USER || "admin").trim();
  const secretKey = (process.env.MINIO_SECRET_KEY || process.env.MINIO_ROOT_PASSWORD || "password123").trim();
  const bucket = (process.env.MINIO_BUCKET || "instanpage").trim();

  if (!minioClientInstance) {
    minioClientInstance = new Minio.Client({
      endPoint: cleanEndpoint,
      port,
      useSSL,
      accessKey,
      secretKey,
    });
  }

  return { client: minioClientInstance, bucket };
}

async function ensureMinioBucket(client: Minio.Client, bucket: string): Promise<void> {
  if (minioBucketInitialized) return;
  try {
    const exists = await client.bucketExists(bucket);
    if (!exists) {
      await client.makeBucket(bucket, "us-east-1");
      const policy = {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { AWS: ["*"] },
            Action: ["s3:GetObject"],
            Resource: [`arn:aws:s3:::${bucket}/*`],
          },
        ],
      };
      await client.setBucketPolicy(bucket, JSON.stringify(policy));
    }
    minioBucketInitialized = true;
  } catch (err) {
    console.warn("ensureMinioBucket notice:", err);
  }
}

export async function uploadToMinio(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  const { client, bucket } = getMinioClient();
  await ensureMinioBucket(client, bucket);

  const safeName = (originalName || "image")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 50) || "upload";

  const ext =
    path.extname(originalName) ||
    (mimeType.includes("png")
      ? ".png"
      : mimeType.includes("webp")
      ? ".webp"
      : mimeType.includes("gif")
      ? ".gif"
      : mimeType.includes("svg")
      ? ".svg"
      : ".jpg");

  const uuid = randomUUID();
  const objectName = `${uuid}-${safeName}${ext}`;

  await client.putObject(bucket, objectName, file, file.length, {
    "Content-Type": mimeType,
  });

  let publicUrl: string;
  if (process.env.MINIO_PUBLIC_URL) {
    const baseUrl = process.env.MINIO_PUBLIC_URL.replace(/\/+$/, "");
    if (baseUrl.endsWith(`/${bucket}`)) {
      publicUrl = `${baseUrl}/${objectName}`;
    } else {
      publicUrl = `${baseUrl}/${bucket}/${objectName}`;
    }
  } else {
    const rawEndpoint = process.env.MINIO_ENDPOINT || "localhost";
    const cleanEndpoint = rawEndpoint
      .replace(/^https?:\/\//, "")
      .split("/")[0]
      .split(":")[0];
    const envPort = process.env.MINIO_PORT ? parseInt(process.env.MINIO_PORT, 10) : undefined;
    const useSSL = process.env.MINIO_USE_SSL === "true" || envPort === 443;
    const port = envPort || (useSSL ? 443 : 9000);
    const protocol = useSSL ? "https" : "http";
    const portSuffix =
      (port === 80 && protocol === "http") || (port === 443 && protocol === "https")
        ? ""
        : `:${port}`;

    publicUrl = `${protocol}://${cleanEndpoint}${portSuffix}/${bucket}/${objectName}`;
  }

  return {
    filename: `minio:${bucket}:${objectName}`,
    url: publicUrl,
  };
}

export async function deleteFromMinio(filename: string): Promise<void> {
  try {
    const { client, bucket: defaultBucket } = getMinioClient();
    let bucket = defaultBucket;
    let objectName = filename;

    if (filename.startsWith("minio:")) {
      const parts = filename.split(":");
      if (parts.length >= 3) {
        bucket = parts[1];
        objectName = parts.slice(2).join(":");
      }
    }

    await client.removeObject(bucket, objectName);
  } catch (err) {
    console.warn("deleteFromMinio warning:", err);
  }
}

// ─── Local Storage Implementation (Dev Only) ────────────────────────────────

export async function uploadToLocal(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  if (isServerlessEnvironment()) {
    throw new Error(
      "Penyimpanan lokal tidak didukung di lingkungan Vercel / serverless karena filesystem bersifat read-only (/var/task). Harap konfigurasi Cloudinary di Environment Variables Vercel: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET."
    );
  }

  const safeName = (originalName || "image")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 50) || "upload";

  const ext =
    path.extname(originalName) ||
    (mimeType.includes("png")
      ? ".png"
      : mimeType.includes("webp")
      ? ".webp"
      : mimeType.includes("gif")
      ? ".gif"
      : mimeType.includes("svg")
      ? ".svg"
      : ".jpg");

  const uuid = randomUUID();
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.promises.mkdir(uploadsDir, { recursive: true });

  const localFileName = `${uuid}-${safeName}${ext}`;
  const localFilePath = path.join(uploadsDir, localFileName);
  await fs.promises.writeFile(localFilePath, file);

  return {
    filename: `uploads/${localFileName}`,
    url: `/uploads/${localFileName}`,
  };
}

export async function deleteFromLocal(filename: string): Promise<void> {
  if (isServerlessEnvironment()) return;
  try {
    const localFilePath = path.join(process.cwd(), "public", filename);
    await fs.promises.unlink(localFilePath);
  } catch {
    // Ignore error if file doesn't exist
  }
}

// ─── Unified Storage API ─────────────────────────────────────────────────────

/**
 * Upload an image buffer using the active storage provider.
 * Provider is selected based on environment:
 * - Vercel / Serverless -> Cloudinary Signed Upload
 * - Localhost / VPS -> MinIO (with graceful local disk fallback if MinIO is not running)
 */
export async function uploadFile(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  const provider = getStorageProvider();

  if (provider === "cloudinary") {
    return uploadToCloudinary(file, mimeType, originalName);
  }

  if (provider === "minio") {
    try {
      return await uploadToMinio(file, mimeType, originalName);
    } catch (minioErr: unknown) {
      if (isServerlessEnvironment()) {
        throw minioErr;
      }
      const minioMsg = minioErr instanceof Error ? minioErr.message : String(minioErr);
      console.warn("MinIO upload gagal atau service belum berjalan, beralih ke penyimpanan lokal /public/uploads:", minioMsg);
      return uploadToLocal(file, mimeType, originalName);
    }
  }

  // Local provider
  return uploadToLocal(file, mimeType, originalName);
}

/**
 * Delete a file using the active storage provider or matching identifier format.
 */
export async function deleteFile(filename: string): Promise<void> {
  if (!filename) return;

  if (filename.startsWith("uploads/")) {
    return deleteFromLocal(filename);
  }

  if (filename.startsWith("minio:")) {
    return deleteFromMinio(filename);
  }

  // Otherwise assume Cloudinary public_id or active provider
  const provider = getStorageProvider();
  if (provider === "minio") {
    return deleteFromMinio(filename);
  }

  return deleteFromCloudinary(filename);
}
