import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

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
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("1. Automatically selects Cloudinary when Cloudinary credentials are set", async () => {
    delete process.env.STORAGE_PROVIDER;
    delete process.env.MINIO_ENDPOINT;
    delete process.env.MINIO_ACCESS_KEY;
    delete process.env.MINIO_SECRET_KEY;
    delete process.env.VERCEL;
    process.env.CLOUDINARY_CLOUD_NAME = "my-cloud";
    process.env.CLOUDINARY_API_KEY = "123456";
    process.env.CLOUDINARY_API_SECRET = "secret";

    const { getStorageProvider } = await import("@/lib/storage");
    expect(getStorageProvider()).toBe("cloudinary");
  });

  it("2. Automatically selects MinIO when MinIO credentials are set", async () => {
    delete process.env.STORAGE_PROVIDER;
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    delete process.env.VERCEL;
    process.env.MINIO_ENDPOINT = "localhost";
    process.env.MINIO_ACCESS_KEY = "admin";
    process.env.MINIO_SECRET_KEY = "password123";

    const { getStorageProvider } = await import("@/lib/storage");
    expect(getStorageProvider()).toBe("minio");
  });

  it("3. Defaults to Cloudinary expectation when running on Vercel without cloud credentials", async () => {
    delete process.env.STORAGE_PROVIDER;
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    delete process.env.MINIO_ENDPOINT;
    delete process.env.MINIO_ACCESS_KEY;
    delete process.env.MINIO_SECRET_KEY;
    process.env.VERCEL = "1";

    const { getStorageProvider, isServerlessEnvironment } = await import("@/lib/storage");
    expect(isServerlessEnvironment()).toBe(true);
    expect(getStorageProvider()).toBe("cloudinary");
  });

  it("4. Prevents local disk write on Vercel / serverless environment with a clear error", async () => {
    process.env.VERCEL = "1";
    delete process.env.STORAGE_PROVIDER;
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    delete process.env.MINIO_ENDPOINT;
    delete process.env.MINIO_ACCESS_KEY;
    delete process.env.MINIO_SECRET_KEY;

    const { uploadToLocal, uploadFile } = await import("@/lib/storage");
    const dummyBuffer = Buffer.from("test-image-data");

    // uploadToLocal must directly throw
    await expect(uploadToLocal(dummyBuffer, "image/png", "test.png")).rejects.toThrow(
      /Penyimpanan lokal tidak didukung di lingkungan Vercel/
    );

    // uploadFile must not try mkdir on /var/task and instead throw Cloudinary configuration error
    await expect(uploadFile(dummyBuffer, "image/png", "test.png")).rejects.toThrow(
      /Konfigurasi Cloudinary belum lengkap/
    );
  });

  it("5. Respects explicit STORAGE_PROVIDER env variable", async () => {
    process.env.STORAGE_PROVIDER = "minio";
    process.env.CLOUDINARY_CLOUD_NAME = "my-cloud";
    process.env.CLOUDINARY_API_KEY = "123456";
    process.env.CLOUDINARY_API_SECRET = "secret";

    const { getStorageProvider } = await import("@/lib/storage");
    expect(getStorageProvider()).toBe("minio");
  });

  it("6. Correctly formats MinIO public URL with custom MINIO_PUBLIC_URL", async () => {
    process.env.STORAGE_PROVIDER = "minio";
    process.env.MINIO_ENDPOINT = "192.168.1.10";
    process.env.MINIO_PORT = "9000";
    process.env.MINIO_ACCESS_KEY = "admin";
    process.env.MINIO_SECRET_KEY = "password123";
    process.env.MINIO_BUCKET = "instanpage";
    process.env.MINIO_PUBLIC_URL = "https://cdn.mycustomdomain.com";

    const { uploadToMinio } = await import("@/lib/storage");
    const dummyBuffer = Buffer.from("image content");
    const result = await uploadToMinio(dummyBuffer, "image/jpeg", "sample.jpg");

    expect(result.filename).toContain("minio:instanpage:");
    expect(result.url).toContain("https://cdn.mycustomdomain.com/instanpage/");
    expect(result.url).toContain("sample.jpg");
  });

  it("7. Extracts and sanitizes credentials from CLOUDINARY_URL or quoted strings", async () => {
    process.env.CLOUDINARY_URL = 'cloudinary://mykey123:mysecret456@mycloud789';
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;

    const { getCleanCloudinaryCredentials } = await import("@/lib/storage");
    const creds = getCleanCloudinaryCredentials();

    expect(creds.apiKey).toBe("mykey123");
    expect(creds.apiSecret).toBe("mysecret456");
    expect(creds.cloudName).toBe("mycloud789");
  });
});
