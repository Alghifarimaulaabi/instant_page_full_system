// lib/storage.ts
// Unified storage manager supporting Cloudinary (Vercel/Production), MinIO (Local/VPS), and Local filesystem fallback.

import { v2 as cloudinary } from "cloudinary";
import * as Minio from "minio";
import { randomUUID } from "crypto";
import crypto from "crypto";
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

// ─── Cloudinary Implementation ───────────────────────────────────────────────

function configureCloudinary(): { cloudName: string; apiKey: string; apiSecret: string } {
  const { cloudName, apiKey, apiSecret } = getCleanCloudinaryCredentials();

  if (!cloudName) {
    throw new Error(
      "CLOUDINARY_CLOUD_NAME belum diatur di Environment Variables Vercel. Harap isi Cloud Name Anda."
    );
  }

  // If api_key and api_secret are provided, configure SDK
  if (apiKey && apiSecret) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
  }

  return { cloudName, apiKey, apiSecret };
}

/**
 * Direct REST upload to Cloudinary using standard HTTPS POST (bypasses SDK stream issues on serverless)
 */
async function directCloudinaryUpload(
  file: Buffer,
  mimeType: string,
  cloudName: string,
  apiKey: string,
  apiSecret: string,
  publicId: string,
  folder?: string,
  preset?: string
): Promise<StorageUploadResult> {
  const formData = new FormData();
  const base64Data = `data:${mimeType};base64,${file.toString("base64")}`;
  formData.append("file", base64Data);

  // If unsigned preset is provided, use unsigned endpoint
  if (preset) {
    formData.append("upload_preset", preset);
    if (folder) formData.append("folder", folder);
  } else {
    // Signed upload: generate HMAC SHA-1 signature
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const paramsToSign: Record<string, string> = {
      overwrite: "true",
      public_id: publicId,
      timestamp: timestamp,
    };
    if (folder) {
      paramsToSign.folder = folder;
    }

    const sortedKeys = Object.keys(paramsToSign).sort();
    const stringToSign = sortedKeys.map((k) => `${k}=${paramsToSign[k]}`).join("&") + apiSecret;
    const signature = crypto.createHash("sha1").update(stringToSign).digest("hex");

    formData.append("api_key", apiKey);
    formData.append("timestamp", timestamp);
    formData.append("signature", signature);
    formData.append("overwrite", "true");
    formData.append("public_id", publicId);
    if (folder) formData.append("folder", folder);
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  const json = await res.json().catch(() => null);

  if (!res.ok || json?.error) {
    const errMessage = json?.error?.message || `HTTP ${res.status}: ${res.statusText || "Forbidden"}`;
    const errObj: any = new Error(errMessage);
    errObj.http_code = res.status;
    throw errObj;
  }

  return {
    filename: json.public_id,
    url: json.secure_url || json.url,
  };
}

export async function uploadToCloudinary(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  const { cloudName, apiKey, apiSecret } = configureCloudinary();
  const preset = process.env.CLOUDINARY_UPLOAD_PRESET?.trim();

  if (!preset && (!apiKey || !apiSecret)) {
    throw new Error(
      "Konfigurasi Cloudinary belum lengkap. Harap pastikan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET (atau CLOUDINARY_URL / CLOUDINARY_UPLOAD_PRESET) sudah diisi di Vercel Environment Variables."
    );
  }

  const safeName = (originalName || "image")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 50) || "upload";
  const uuid = randomUUID();
  const folder = (process.env.CLOUDINARY_FOLDER || "instanpage")
    .trim()
    .replace(/^["'/]+|["'/]+$/g, "");
  const publicId = `${uuid}-${safeName}`;

  // Strategy 1: Direct HTTP REST upload (most reliable on AWS Lambda / Vercel)
  try {
    return await directCloudinaryUpload(
      file,
      mimeType,
      cloudName,
      apiKey,
      apiSecret,
      publicId,
      folder || undefined,
      preset || undefined
    );
  } catch (directErr: any) {
    console.warn("Cloudinary direct REST upload error, trying SDK uploader:", directErr?.message);

    // Strategy 2: Fallback to Cloudinary SDK upload
    try {
      const base64Data = `data:${mimeType};base64,${file.toString("base64")}`;
      const uploadOptions: Record<string, any> = {
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        public_id: publicId,
        resource_type: "auto",
        overwrite: true,
      };
      if (folder) uploadOptions.folder = folder;
      if (preset) uploadOptions.upload_preset = preset;

      const sdkResult = await cloudinary.uploader.upload(base64Data, uploadOptions);
      return {
        filename: sdkResult.public_id,
        url: sdkResult.secure_url,
      };
    } catch (sdkErr: any) {
      console.error("Cloudinary SDK upload also failed:", sdkErr);

      const rawMsg = directErr?.message || sdkErr?.message || "Unknown error";
      const is403 =
        directErr?.http_code === 403 ||
        sdkErr?.http_code === 403 ||
        rawMsg.includes("403") ||
        rawMsg.toLowerCase().includes("signature") ||
        rawMsg.toLowerCase().includes("forbidden");

      if (is403) {
        const maskedKey = apiKey
          ? `${apiKey.slice(0, Math.min(4, apiKey.length))}***${apiKey.slice(-3)}`
          : "(kosong)";
        throw new Error(
          `Cloudinary upload gagal (403 Forbidden).\n` +
          `Respon Cloudinary: "${rawMsg}".\n` +
          `Kredensial terbaca: Cloud Name = "${cloudName}", API Key = "${maskedKey}".\n` +
          `Panduan perbaikan:\n` +
          `1. Pastikan Cloud Name di Vercel sama dengan yang tertera di console.cloudinary.com (bukan username/email login Anda).\n` +
          `2. Atau gunakan Unsigned Upload Preset: Buat Upload Preset di Cloudinary (Settings -> Upload -> Add upload preset, pilih Unsigned), lalu tambahkan env CLOUDINARY_UPLOAD_PRESET di Vercel.\n` +
          `3. Lakukan REDEPLOY di Vercel setelah mengubah Environment Variables.`
        );
      }

      throw new Error(`Cloudinary upload gagal: ${rawMsg}`);
    }
  }
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  try {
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
  } catch (err) {
    // Ignore error if file doesn't exist
  }
}

// ─── Unified Storage API ─────────────────────────────────────────────────────

/**
 * Upload an image buffer using the active storage provider.
 * Provider is selected based on environment:
 * - Vercel / Serverless -> Cloudinary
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
    } catch (minioErr: any) {
      if (isServerlessEnvironment()) {
        throw minioErr;
      }
      console.warn("MinIO upload gagal atau service belum berjalan, beralih ke penyimpanan lokal /public/uploads:", minioErr?.message);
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
