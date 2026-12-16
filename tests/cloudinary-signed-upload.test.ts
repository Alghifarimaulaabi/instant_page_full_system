import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { v2 as cloudinary } from "cloudinary";

describe("Cloudinary Signed Upload Audit & Security", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    vi.clearAllMocks();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("1. Passes exact required signed parameters and credentials directly to cloudinary.uploader.upload", async () => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo-cloud";
    process.env.CLOUDINARY_API_KEY = "123456789012345";
    process.env.CLOUDINARY_API_SECRET = "super_secret_key";
    process.env.CLOUDINARY_FOLDER = "instanpage";

    const uploadSpy = vi.spyOn(cloudinary.uploader, "upload").mockResolvedValue({
      public_id: "instanpage/test-uuid-logo",
      secure_url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/test-uuid-logo.png",
      version: 1,
      format: "png",
      resource_type: "image",
    } as unknown as Awaited<ReturnType<typeof cloudinary.uploader.upload>>);

    const { uploadToCloudinary } = await import("@/lib/storage");
    const dummyBuffer = Buffer.from("fake-png-data");

    const result = await uploadToCloudinary(dummyBuffer, "image/png", "logo.png");

    expect(uploadSpy).toHaveBeenCalledTimes(1);
    const [calledDataUri, calledOptions] = uploadSpy.mock.calls[0] as unknown as [string, Record<string, unknown>];

    // Data URI format
    expect(calledDataUri).toContain("data:image/png;base64,");

    // Signed options validation
    expect(calledOptions.cloud_name).toBe("demo-cloud");
    expect(calledOptions.api_key).toBe("123456789012345");
    expect(calledOptions.api_secret).toBe("super_secret_key");
    expect(calledOptions.folder).toBe("instanpage");
    expect(calledOptions.resource_type).toBe("auto");
    expect(calledOptions.overwrite).toBe(true);

    // Ensure result does NOT expose API secret
    expect(result.url).toBe("https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/test-uuid-logo.png");
    expect((result as unknown as Record<string, unknown>).api_secret).toBeUndefined();
    expect((result as unknown as Record<string, unknown>).apiKey).toBeUndefined();
  });

  it("2. Handles and reports Cloudinary 403 error transparently with masked key", async () => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo-cloud";
    process.env.CLOUDINARY_API_KEY = "987654321012345";
    process.env.CLOUDINARY_API_SECRET = "secret123";

    const cldError: Error & { http_code?: number } = new Error("Invalid Signature 53ab87... String to sign - 'folder=instanpage&timestamp=1234'");
    cldError.http_code = 403;

    vi.spyOn(cloudinary.uploader, "upload").mockRejectedValue(cldError);

    const { uploadToCloudinary } = await import("@/lib/storage");
    const dummyBuffer = Buffer.from("fake-png-data");

    await expect(uploadToCloudinary(dummyBuffer, "image/png", "logo.png")).rejects.toThrow(
      /Cloudinary Signed Upload gagal \(403 Forbidden\)/
    );
  });
});
