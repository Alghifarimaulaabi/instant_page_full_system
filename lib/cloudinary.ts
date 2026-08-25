// lib/cloudinary.ts
// Storage helper — Cloudinary with resilient local storage fallback
import { v2 as cloudinary } from "cloudinary";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

const CLOUDINARY_FOLDER = "instanpage";

/**
 * Upload buffer ke Cloudinary (dengan fallback ke penyimpanan lokal /public/uploads).
 * Mengembalikan { filename, url }
 */
export async function uploadToCloudinary(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<{ filename: string; url: string }> {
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
  const publicId = `${CLOUDINARY_FOLDER}/${uuid}-${safeName}`;

  if (
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ) {
    try {
      const res = await new Promise<{ filename: string; url: string }>(
        (resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              public_id: publicId,
              resource_type: "auto",
              overwrite: false,
              unique_filename: false,
            },
            (error, result) => {
              if (error || !result) {
                return reject(error ?? new Error("Cloudinary upload failed"));
              }
              resolve({
                filename: result.public_id,
                url: result.secure_url,
              });
            }
          );

          uploadStream.on("error", (err) => {
            reject(err);
          });

          uploadStream.end(file);
        }
      );
      return res;
    } catch (cloudinaryErr) {
      console.warn(
        "Cloudinary upload error, falling back to local /public/uploads:",
        cloudinaryErr
      );
    }
  }

  // Fallback: local storage in public/uploads/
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

/**
 * Hapus aset dari Cloudinary atau filesystem lokal
 */
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  if (publicId.startsWith("uploads/")) {
    const localFilePath = path.join(process.cwd(), "public", publicId);
    try {
      await fs.promises.unlink(localFilePath);
    } catch (e) {}
    return;
  }
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (e) {}
}
