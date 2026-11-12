/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { v2 as cloudinary } from "cloudinary";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

vi.mock("@/lib/domain/plans", () => ({
  checkStorageQuota: vi.fn(),
}));

vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findFirst: vi.fn(),
    },
    media: {
      create: vi.fn(),
    },
  },
}));

import { auth } from "@/auth";
import { checkStorageQuota } from "@/lib/domain/plans";
import { prisma } from "@/lib/prisma";

describe("Direct Cloudinary Signed Upload Flow (Vercel 413 Fix)", () => {
  const originalEnv = process.env;
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    process.env = {
      ...originalEnv,
      VERCEL: "1",
      STORAGE_PROVIDER: "cloudinary",
      CLOUDINARY_CLOUD_NAME: "demo-cloud",
      CLOUDINARY_API_KEY: "123456789012345",
      CLOUDINARY_API_SECRET: "super_secret_key",
      CLOUDINARY_FOLDER: "instanpage",
    };
    vi.clearAllMocks();
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (checkStorageQuota as any).mockResolvedValue({
      allowed: true,
      usedMb: 5,
      limitMb: 100,
    });
  });

  afterEach(() => {
    process.env = originalEnv;
    globalThis.fetch = originalFetch;
  });

  it("createCloudinaryUploadSignature generates verifiable signature without exposing apiSecret", async () => {
    const { createCloudinaryUploadSignature, isValidCloudinaryAssetUrl } = await import("@/lib/storage");
    const sig = createCloudinaryUploadSignature("foto banner!.png");

    expect(sig.uploadUrl).toBe("https://api.cloudinary.com/v1_1/demo-cloud/image/upload");
    expect(sig.cloudName).toBe("demo-cloud");
    expect(sig.apiKey).toBe("123456789012345");
    expect(sig.folder).toBe("instanpage");
    expect(sig.publicId).toMatch(/foto_banner_/);
    expect((sig as any).apiSecret).toBeUndefined();
    expect((sig as any).api_secret).toBeUndefined();

    const expectedSignature = cloudinary.utils.api_sign_request(
      {
        folder: sig.folder,
        public_id: sig.publicId,
        timestamp: sig.timestamp,
      },
      "super_secret_key"
    );
    expect(sig.signature).toBe(expectedSignature);

    expect(
      isValidCloudinaryAssetUrl(
        `https://res.cloudinary.com/demo-cloud/image/upload/v123/instanpage/${sig.publicId}.png`
      )
    ).toBe(true);
    expect(isValidCloudinaryAssetUrl("https://evil.example.com/demo-cloud/image.png")).toBe(false);
    expect(isValidCloudinaryAssetUrl("https://res.cloudinary.com/other-cloud/image/upload/a.png")).toBe(false);
  });

  it("POST /api/uploads/signature enforces auth, file validation, quota, and returns direct upload params for files > 4.5 MB", async () => {
    const { POST } = await import("@/app/api/uploads/signature/route");

    // 1. Unauthenticated
    (auth as any).mockResolvedValueOnce(null);
    const unauthRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({ filename: "hero.png", mimeType: "image/png", size: 1024 }),
      }) as any
    );
    expect(unauthRes.status).toBe(401);

    // 2. Unsupported MIME type
    const badMimeRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({ filename: "malware.exe", mimeType: "application/x-msdownload", size: 1024 }),
      }) as any
    );
    expect(badMimeRes.status).toBe(400);

    // 3. Exceeds 10 MB direct limit
    const tooLargeRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({ filename: "huge.png", mimeType: "image/png", size: 11 * 1024 * 1024 }),
      }) as any
    );
    expect(tooLargeRes.status).toBe(400);

    // 4. Quota exceeded
    (checkStorageQuota as any).mockResolvedValueOnce({
      allowed: false,
      usedMb: 25,
      limitMb: 25,
    });
    const quotaRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({ filename: "hero.jpg", mimeType: "image/jpeg", size: 6 * 1024 * 1024 }),
      }) as any
    );
    expect(quotaRes.status).toBe(403);

    // 5. Valid 7 MB upload (previously failed with HTTP 413 on Vercel!)
    const okRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({
          filename: "hero-banner.webp",
          mimeType: "image/webp",
          size: 7 * 1024 * 1024,
        }),
      }) as any
    );
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.success).toBe(true);
    expect(okJson.data.mode).toBe("cloudinary-direct");
    expect(okJson.data.uploadUrl).toBe("https://api.cloudinary.com/v1_1/demo-cloud/image/upload");
    expect(okJson.data.signature).toBeTruthy();
    expect(okJson.data.apiSecret).toBeUndefined();

    // 6. Local/MinIO mode returns server fallback
    process.env.VERCEL = "";
    process.env.STORAGE_PROVIDER = "minio";
    const serverRes = await POST(
      new Request("http://localhost/api/uploads/signature", {
        method: "POST",
        body: JSON.stringify({
          filename: "local.png",
          mimeType: "image/png",
          size: 2 * 1024 * 1024,
        }),
      }) as any
    );
    expect(serverRes.status).toBe(200);
    const serverJson = await serverRes.json();
    expect(serverJson.data.mode).toBe("server");
    expect(serverJson.data.uploadUrl).toBe("/api/uploads");
  });

  it("POST /api/uploads/complete verifies Cloudinary asset URL, checks quota, and creates Media DB record", async () => {
    const { POST } = await import("@/app/api/uploads/complete/route");
    const validSiteId = "11111111-1111-4111-8111-111111111111";

    // Spoofed external URL should be rejected
    const spoofRes = await POST(
      new Request("http://localhost/api/uploads/complete", {
        method: "POST",
        body: JSON.stringify({
          siteId: validSiteId,
          publicId: "instanpage/abc",
          url: "https://attacker.example.com/payload.png",
          originalName: "payload.png",
          mimeType: "image/png",
          size: 1024,
        }),
      }) as any
    );
    expect(spoofRes.status).toBe(400);

    // Valid completion saves DB record with Cloudinary public_id
    (prisma.site.findFirst as any).mockResolvedValueOnce({ id: validSiteId });
    (prisma.media.create as any).mockResolvedValueOnce({
      id: "media-99",
      filename: "instanpage/uuid-hero",
      url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-hero.webp",
    });

    const okRes = await POST(
      new Request("http://localhost/api/uploads/complete", {
        method: "POST",
        body: JSON.stringify({
          siteId: validSiteId,
          publicId: "instanpage/uuid-hero",
          url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-hero.webp",
          originalName: "hero.webp",
          mimeType: "image/webp",
          size: 7 * 1024 * 1024,
        }),
      }) as any
    );
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.success).toBe(true);
    expect(okJson.data).toEqual({
      id: "media-99",
      url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-hero.webp",
      filename: "instanpage/uuid-hero",
    });
    expect(prisma.media.create).toHaveBeenCalledWith({
      data: {
        siteId: validSiteId,
        filename: "instanpage/uuid-hero",
        originalName: "hero.webp",
        url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-hero.webp",
        mimeType: "image/webp",
        size: 7 * 1024 * 1024,
      },
    });
  });

  it("uploadImageFile uploads large files directly to Cloudinary without posting binary to /api/uploads", async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url === "/api/uploads/signature") {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              mode: "cloudinary-direct",
              uploadUrl: "https://api.cloudinary.com/v1_1/demo-cloud/image/upload",
              apiKey: "123456789012345",
              timestamp: 1700000000,
              signature: "sig-xyz",
              publicId: "uuid-large_photo",
              folder: "instanpage",
            },
          }),
          { status: 200 }
        );
      }
      if (url === "https://api.cloudinary.com/v1_1/demo-cloud/image/upload") {
        return new Response(
          JSON.stringify({
            public_id: "instanpage/uuid-large_photo",
            secure_url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-large_photo.jpg",
            bytes: 6_500_000,
          }),
          { status: 200 }
        );
      }
      if (url === "/api/uploads/complete") {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              id: "media-1",
              url: "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-large_photo.jpg",
              filename: "instanpage/uuid-large_photo",
            },
          }),
          { status: 200 }
        );
      }
      throw new Error(`Unexpected fetch URL: ${url}`);
    });
    globalThis.fetch = fetchMock as any;

    const { uploadImageFile } = await import("@/lib/upload-client");
    const bigBytes = new Uint8Array(6_500_000);
    const file = new File([bigBytes], "large photo.jpg", { type: "image/jpeg" });

    const result = await uploadImageFile(file, "site-123");

    expect(result.url).toBe(
      "https://res.cloudinary.com/demo-cloud/image/upload/v1/instanpage/uuid-large_photo.jpg"
    );
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(fetchMock.mock.calls.map((c) => c[0])).toEqual([
      "/api/uploads/signature",
      "https://api.cloudinary.com/v1_1/demo-cloud/image/upload",
      "/api/uploads/complete",
    ]);
  });

  it("uploadImageFile handles server mode fallback and gives clear message on 413", async () => {
    globalThis.fetch = vi.fn(async (url: string) => {
      if (url === "/api/uploads/signature") {
        return new Response(
          JSON.stringify({
            success: true,
            data: { mode: "server", uploadUrl: "/api/uploads" },
          }),
          { status: 200 }
        );
      }
      return new Response("", { status: 413, statusText: "Payload Too Large" });
    }) as any;

    const { uploadImageFile } = await import("@/lib/upload-client");
    const file = new File(["img"], "photo.png", { type: "image/png" });

    await expect(uploadImageFile(file)).rejects.toThrow(/413/);
  });

  it("uploadImageFile formats Cloudinary 403 missing permissions (actions=['create']) with actionable Master Admin guidance", async () => {
    globalThis.fetch = vi.fn(async (url: string) => {
      if (url === "/api/uploads/signature") {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              mode: "cloudinary-direct",
              uploadUrl: "https://api.cloudinary.com/v1_1/demo-cloud/image/upload",
              cloudName: "demo-cloud",
              apiKey: "123456789012345",
              timestamp: 1700000000,
              signature: "sig-xyz",
              publicId: "uuid-photo",
              folder: "instanpage",
            },
          }),
          { status: 200 }
        );
      }
      return new Response(
        JSON.stringify({
          error: {
            message:
              '[prodenv:799d6328957cfb1a860ddef5ff1a3e] Request forbidden due to missing permissions (actions=["create"])',
          },
        }),
        { status: 403 }
      );
    }) as any;

    const { uploadImageFile } = await import("@/lib/upload-client");
    const file = new File(["img"], "photo.png", { type: "image/png" });

    await expect(uploadImageFile(file)).rejects.toThrow(/Master Admin/);
  });
});
