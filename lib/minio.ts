// lib/minio.ts
import { Client } from "minio";
import { randomUUID } from "crypto";

export const minioClient = new Client({
  endPoint: process.env.MINIO_ENDPOINT!,      // mis. "localhost" (dev) / "minio" (docker network)
  port: Number(process.env.MINIO_PORT ?? 9000),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

export const MEDIA_BUCKET = process.env.MINIO_BUCKET ?? "instanpage-media";

// Panggil sekali saat boot (mis. di instrumentation.ts) atau lazy di sini.
export async function ensureBucket() {
  const exists = await minioClient.bucketExists(MEDIA_BUCKET).catch(() => false);
  if (!exists) {
    await minioClient.makeBucket(MEDIA_BUCKET);
    // dev only — biar url public bisa diakses langsung tanpa presign.
    // Di production sebaiknya di-serve lewat Nginx/reverse proxy, bukan bucket policy public.
    await minioClient.setBucketPolicy(
      MEDIA_BUCKET,
      JSON.stringify({
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: "*",
            Action: ["s3:GetObject"],
            Resource: [`arn:aws:s3:::${MEDIA_BUCKET}/*`],
          },
        ],
      })
    );
  }
}

export async function uploadToMinio(file: Buffer, mimeType: string, originalName: string) {
  await ensureBucket();
  const ext = originalName.includes(".") ? originalName.split(".").pop() : "";
  const filename = `${randomUUID()}${ext ? "." + ext : ""}`;

  await minioClient.putObject(MEDIA_BUCKET, filename, file, file.length, {
    "Content-Type": mimeType,
  });

  const publicBase = process.env.MINIO_PUBLIC_URL ?? `http://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}`;
  const url = `${publicBase}/${MEDIA_BUCKET}/${filename}`;

  return { filename, url };
}

export async function deleteFromMinio(filename: string) {
  await minioClient.removeObject(MEDIA_BUCKET, filename);
}