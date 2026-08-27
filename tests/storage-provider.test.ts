import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  getStorageProvider,
  isServerlessEnvironment,
  getCleanCloudinaryCredentials,
  uploadToLocal,
  uploadToMinio,
  uploadFile,
} from "@/lib/storage";

// Hoisted top-level mock for MinIO with ES Class constructor
vi.mock("minio", () => {
  return {
    Client: class MockMinioClient {
      bucketExists = vi.fn().mockResolvedValue(true);
      makeBucket = vi.fn().mockResolvedValue(undefined);
      setBucketPolicy = vi.fn().mockResolvedValue(undefined);
      putObject = vi.fn().mockResolvedValue({ etag: "12345" });
      removeObject = vi.fn().mockResolvedValue(undefined);
    },
  };
});

describe("Storage Provider & Multi-Target Upload Architecture", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("1. Defaults to MinIO on Localhost / VPS", () => {
    delete process.env.STORAGE_PROVIDER;
    delete process.env.VERCEL;
    delete process.env.AWS_LAMBDA_FUNCTION_NAME;

    expect(getStorageProvider()).toBe("minio");
  });

  it("2. Defaults to Cloudinary on Vercel / Serverless", () => {
    delete process.env.STORAGE_PROVIDER;
    process.env.VERCEL = "1";

    expect(isServerlessEnvironment()).toBe(true);
    expect(getStorageProvider()).toBe("cloudinary");
  });

  it("3. Respects explicit STORAGE_PROVIDER env variable", () => {
    process.env.STORAGE_PROVIDER = "local";
    process.env.VERCEL = "1";

    expect(getStorageProvider()).toBe("local");
  });

  it("4. Prevents local disk write on Vercel with clear error if Cloudinary is unconfigured", async () => {
    process.env.VERCEL = "1";
    delete process.env.STORAGE_PROVIDER;
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    delete process.env.CLOUDINARY_URL;
    delete process.env.CLOUDINARY_UPLOAD_PRESET;

    const dummyBuffer = Buffer.from("test-image-data");

    // uploadToLocal must directly throw
    await expect(uploadToLocal(dummyBuffer, "image/png", "test.png")).rejects.toThrow(
      /Penyimpanan lokal tidak didukung di lingkungan Vercel/
    );

    // uploadFile on Vercel must throw Cloudinary configuration error
    await expect(uploadFile(dummyBuffer, "image/png", "test.png")).rejects.toThrow(
      /Konfigurasi Cloudinary belum lengkap/
    );
  });

  it("5. Correctly formats MinIO public URL with custom MINIO_PUBLIC_URL", async () => {
    process.env.STORAGE_PROVIDER = "minio";
    process.env.MINIO_ENDPOINT = "192.168.1.10";
    process.env.MINIO_PORT = "9000";
    process.env.MINIO_ACCESS_KEY = "admin";
    process.env.MINIO_SECRET_KEY = "password123";
    process.env.MINIO_BUCKET = "instanpage";
    process.env.MINIO_PUBLIC_URL = "https://cdn.mycustomdomain.com";

    const dummyBuffer = Buffer.from("image content");
    const result = await uploadToMinio(dummyBuffer, "image/jpeg", "sample.jpg");

    expect(result.filename).toContain("minio:instanpage:");
    expect(result.url).toContain("https://cdn.mycustomdomain.com/instanpage/");
    expect(result.url).toContain("sample.jpg");
  });

  it("6. Extracts and sanitizes credentials from CLOUDINARY_URL", () => {
    process.env.CLOUDINARY_URL = "cloudinary://mykey123:mysecret456@mycloud789";

    const creds = getCleanCloudinaryCredentials();

    expect(creds.apiKey).toBe("mykey123");
    expect(creds.apiSecret).toBe("mysecret456");
    expect(creds.cloudName).toBe("mycloud789");
  });
});
