// lib/cloudinary.ts
// Storage helper — Cloudinary (pengganti MinIO untuk deployment Vercel)
// API contract yang dikembalikan IDENTIK dengan lib/minio.ts sebelumnya:
//   uploadToCloudinary  → { filename: string; url: string }
//   deleteFromCloudinary → void
//
// "filename" yang kita simpan di kolom Media.filename sekarang berisi
// Cloudinary public_id (mis. "instanpage/uuid-nama-file"),
// sehingga kita bisa memanggilnya lagi saat delete.

import { v2 as cloudinary } from "cloudinary";
import { randomUUID } from "crypto";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure: true,
});

const CLOUDINARY_FOLDER = "instanpage";

/**
 * Upload buffer ke Cloudinary.
 * Mengembalikan { filename, url } agar API contract tidak berubah.
 * - filename = Cloudinary public_id  (dipakai saat delete)
 * - url      = secure_url Cloudinary (disimpan di Media.url)
 */
export async function uploadToCloudinary(
  file: Buffer,
  mimeType: string,
  originalName: string
): Promise<{ filename: string; url: string }> {
  // Buat public_id dari UUID + nama asli tanpa ekstensi
  const baseName = originalName.replace(/\.[^/.]+$/, "").replace(/\s+/g, "_");
  const publicId = `${CLOUDINARY_FOLDER}/${randomUUID()}-${baseName}`;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        resource_type: "image",
        // Cloudinary akan mendeteksi format otomatis dari mimeType
        // (png, jpg, webp, gif semuanya didukung)
        overwrite: false,
        unique_filename: false,
      },
      (error, result) => {
        if (error || !result) {
          return reject(error ?? new Error("Cloudinary upload failed"));
        }
        resolve({
          filename: result.public_id,   // simpan di Media.filename
          url: result.secure_url,       // simpan di Media.url
        });
      }
    );

    uploadStream.end(file);
  });
}

/**
 * Hapus aset dari Cloudinary berdasarkan public_id
 * (yang tersimpan di kolom Media.filename).
 */
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
