// lib/storage.ts
// Unified storage manager supporting Cloudinary (Vercel/Production), MinIO (Local/VPS), and Local filesystem fallback.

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
 */
export function getCleanCloudinaryCredentials(): {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
} {
  const sanitize = (val?: string) =>
    val?.trim().replace(/^["']|["']$/g, "").trim() || "";

  let cloudName = sanitize(process.env.CLOUDINARY_CLOUD_NAME);
  let apiKey = sanitize(process.env.CLOUDINARY_API_KEY);
  let apiSecret = sanitize(process.env.CLOUDINARY_API_SECRET);
  const cloudinaryUrl = sanitize(process.env.CLOUDINARY_URL);

  // If CLOUDINARY_URL is provided, extract credentials from it
  if (cloudinaryUrl && cloudinaryUrl.startsWith("cloudinary://")) {
    try {
      const match = cloudinaryUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
      if (match) {
        if (!apiKey) apiKey = match[1];
        if (!apiSecret) apiSecret = match[2];
        if (!cloudName) cloudName = match[3];
      }
    } catch {}
  }

  // If user accidentally pasted the full CLOUDINARY_URL into CLOUDINARY_CLOUD_NAME or CLOUDINARY_API_KEY
  if (cloudName.startsWith("cloudinary://")) {
    const match = cloudName.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (match) {
      apiKey = match[1];
      apiSecret = match[2];
      cloudName = match[3];
    }
  }

  return { cloudName, apiKey, apiSecret };
}

/**
 * Determines which storage provider to use.
 * 1. If STORAGE_PROVIDER is explicitly set ("cloudinary" | "minio" | "local"), respect it.
 * 2. If Cloudinary credentials are fully provided, use "cloudinary".
 * 3. If MinIO credentials are fully provided, use "minio".
 * 4. If running in a serverless environment (Vercel), default to "cloudinary".
 * 5. Otherwise, default to "local" (for local Node.js development server).
 */
export function getStorageProvider(): StorageProvider {
  const explicit = process.env.STORAGE_PROVIDER?.toLowerCase().trim();
  if (explicit === "cloudinary" || explicit === "minio" || explicit === "local") {
    return explicit as StorageProvider;
  }

  // Auto-detection
  const { cloudName, apiKey, apiSecret } = getCleanCloudinaryCredentials();
  const hasCloudinary = Boolean(cloudName && apiKey && apiSecret);

  const hasMinio = Boolean(
    process.env.MINIO_ENDPOINT &&
    (process.env.MINIO_ACCESS_KEY || process.env.MINIO_ROOT_USER) &&
    (process.env.MINIO_SECRET_KEY || process.env.MINIO_ROOT_PASSWORD)
  );

  if (hasCloudinary) return "cloudinary";
  if (hasMinio) return "minio";

  if (isServerlessEnvironment()) {
    // In Vercel, we must use Cloudinary because disk is read-only
    return "cloudinary";
  }

  return "local";
}

// ─── Cloudinary Implementation ───────────────────────────────────────────────

function configureCloudinary() {
  const { cloudName, apiKey, apiSecret } = getCleanCloudinaryCredentials();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Konfigurasi Cloudinary belum lengkap. Harap tambahkan CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET (atau CLOUDINARY_URL) di Environment Variables Vercel."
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

export async function uploadToCloudinary(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<StorageUploadResult> {
  configureCloudinary();

  const safeName = (originalName || "image")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 50) || "upload";
  const uuid = randomUUID();
  const folder = (process.env.CLOUDINARY_FOLDER || "instanpage")
    .trim()
    .replace(/^["'/]+|["'/]+$/g, "");
  const publicId = `${uuid}-${safeName}`;

  return new Promise<StorageUploadResult>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder || undefined,
        public_id: publicId,
        resource_type: "auto",
        overwrite: true,
      },
      (error, result) => {
        if (error || !result) {
          const is403 =
            error?.http_code === 403 ||
            error?.message?.includes("403") ||
            error?.message?.toLowerCase().includes("signature");
          if (is403) {
            return reject(
              new Error(
                `Cloudinary upload gagal (403 Forbidden): Kredensial tidak cocok atau akses ditolak. Periksa CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET di Vercel Dashboard. Pastikan akun Cloudinary aktif, tidak ada spasi/petik ekstra, dan lakukan REDEPLOY di Vercel setelah mengubah env vars.`
              )
            );
          }
          return reject(
            new Error(`Cloudinary upload gagal: ${error?.message || "Unknown error"}`)
          );
        }
        resolve({
          filename: result.public_id,
          url: result.secure_url,
        });
      }
    );

    uploadStream.on("error", (err) => {
      reject(new Error(`Cloudinary stream error: ${err?.message || err}`));
    });

    uploadStream.end(file);
  });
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

  const accessKey = (process.env.MINIO_ACCESS_KEY || process.env.MINIO_ROOT_USER || "").trim();
  const secretKey = (process.env.MINIO_SECRET_KEY || process.env.MINIO_ROOT_PASSWORD || "").trim();
  const bucket = (process.env.MINIO_BUCKET || "instanpage").trim();

  if (!accessKey || !secretKey) {
    throw new Error(
      "Konfigurasi MinIO belum lengkap. Harap pastikan MINIO_ENDPOINT, MINIO_ACCESS_KEY, dan MINIO_SECRET_KEY sudah diatur."
    );
  }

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
 * Provider is selected based on STORAGE_PROVIDER env or auto-detected.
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
      console.warn("MinIO upload gagal, mencoba fallback lokal:", minioErr?.message);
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
