/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

vi.mock("@/lib/domain/plans", () => ({
  checkStorageQuota: vi.fn(),
  checkSiteQuota: vi.fn(),
}));

vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

vi.mock("@/lib/auth/require-site-owner", () => ({
  requireSiteOwner: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findFirst: vi.fn(),
      create: vi.fn(),
    },
    media: {
      create: vi.fn(),
    },
  },
}));

vi.mock("minio", () => ({
  Client: class MockMinioClient {
    bucketExists = vi.fn().mockResolvedValue(true);
    putObject = vi.fn().mockResolvedValue({ etag: "123" });
  },
}));

import { auth } from "@/auth";
import { checkStorageQuota, checkSiteQuota } from "@/lib/domain/plans";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { prisma } from "@/lib/prisma";
import { POST as uploadPost } from "@/app/api/uploads/route";
import { POST as duplicatePost } from "@/app/api/sites/[id]/duplicate/route";
import {
  detectImageMimeFromBuffer,
  getSafeImageExtension,
  isAllowedUploadMimeType,
  resolveUploadMimeType,
} from "@/lib/upload-constants";
import { uploadToMinio } from "@/lib/storage";
import {
  sanitizeHref,
  sanitizeInlineHtml,
  sanitizeMediaUrl,
  sanitizePuckData,
} from "@/lib/puckeditor/sanitize";

describe("High-Risk Security Fixes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("1. Upload File Security & XSS Prevention", () => {
    it("menolak SVG dan file berbahaya pada upload-constants", () => {
      expect(isAllowedUploadMimeType("image/svg+xml")).toBe(false);
      expect(isAllowedUploadMimeType("text/html")).toBe(false);
      expect(resolveUploadMimeType("", "evil.html")).toBe("");
      expect(getSafeImageExtension("image/png")).toBe(".png");
      expect(getSafeImageExtension("text/html")).toBe(".jpg");
    });

    it("mendeteksi magic bytes gambar valid dan menolak HTML/script palsu", () => {
      const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
      const jpegMagic = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00]);
      const htmlBytes = Buffer.from("<script>alert(1)</script>");
      const svgBytes = Buffer.from('<svg onload="alert(1)"></svg>');

      expect(detectImageMimeFromBuffer(pngMagic)).toBe("image/png");
      expect(detectImageMimeFromBuffer(jpegMagic)).toBe("image/jpeg");
      expect(detectImageMimeFromBuffer(htmlBytes)).toBeNull();
      expect(detectImageMimeFromBuffer(svgBytes)).toBeNull();
    });

    it("POST /api/uploads menolak file .html dengan MIME kosong maupun gambar palsu", async () => {
      (auth as any).mockResolvedValue({ user: { id: "user-1" } });
      (checkStorageQuota as any).mockResolvedValue({ allowed: true, limitMb: 100 });

      // Kasus 1: evil.html dengan MIME kosong
      const form1 = new FormData();
      form1.append("file", new File(["<script>alert(1)</script>"], "evil.html", { type: "" }));
      const req1 = new NextRequest("http://localhost/api/uploads", { method: "POST", body: form1 });
      const res1 = await uploadPost(req1);
      expect(res1.status).toBe(400);

      // Kasus 2: spoofed MIME image/png tapi isi HTML
      const form2 = new FormData();
      form2.append("file", new File(["<script>alert(1)</script>"], "fake.png", { type: "image/png" }));
      const req2 = new NextRequest("http://localhost/api/uploads", { method: "POST", body: form2 });
      const res2 = await uploadPost(req2);
      expect(res2.status).toBe(400);
    });

    it("POST /api/uploads menerima PNG valid dan menyimpan dengan ekstensi aman dari MIME", async () => {
      process.env.STORAGE_PROVIDER = "minio";
      process.env.MINIO_PUBLIC_URL = "https://cdn.example.com";
      (auth as any).mockResolvedValue({ user: { id: "user-1" } });
      (checkStorageQuota as any).mockResolvedValue({ allowed: true, limitMb: 100 });
      (prisma.site.findFirst as any).mockResolvedValue({ id: "site-1" });
      (prisma.media.create as any).mockImplementation(({ data }: any) =>
        Promise.resolve({ id: "media-1", ...data })
      );

      const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
      const form = new FormData();
      form.append("file", new File([pngBytes], "sneaky.html", { type: "image/png" }));
      const req = new NextRequest("http://localhost/api/uploads", { method: "POST", body: form });

      const res = await uploadPost(req);
      const json = await res.json();

      expect(res.status).toBe(200);
      expect(json.success).toBe(true);
      expect(json.data.filename.endsWith(".png")).toBe(true);
      expect(json.data.filename.endsWith(".html")).toBe(false);
    });

    it("uploadToMinio tidak pernah memakai ekstensi .html/.svg dari nama file", async () => {
      process.env.MINIO_PUBLIC_URL = "https://cdn.example.com";
      const res = await uploadToMinio(Buffer.from([0x89, 0x50, 0x4e, 0x47]), "image/png", "payload.html");
      expect(res.url.endsWith(".png")).toBe(true);
      expect(res.url.endsWith(".html")).toBe(false);
    });
  });

  describe("2. Stored XSS Sanitization pada Komponen Puck", () => {
    it("sanitizeInlineHtml mengizinkan tag dasar aman namun meng-escape script dan atribut event", () => {
      expect(sanitizeInlineHtml("Save 30% on<br>First Consult")).toBe("Save 30% on<br />First Consult");
      expect(sanitizeInlineHtml('Hello <b>World</b> <script>alert(1)</script>')).toBe(
        "Hello <b>World</b> &lt;script&gt;alert(1)&lt;/script&gt;"
      );
      expect(sanitizeInlineHtml('<img src=x onerror="alert(1)"><b onclick="xss()">Hi</b>')).toBe(
        "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&lt;b onclick=&quot;xss()&quot;&gt;Hi</b>"
      );
    });

    it("sanitizeHref memblokir skema berbahaya (javascript, vbscript, data) dan menjaga URL aman", () => {
      expect(sanitizeHref("javascript:alert(1)")).toBe("#");
      expect(sanitizeHref("  java\tscript:alert(1)")).toBe("#");
      expect(sanitizeHref("vbscript:msgbox(1)")).toBe("#");
      expect(sanitizeHref("data:text/html,<script>alert(1)</script>")).toBe("#");
      expect(sanitizeHref("//evil.example.com/phish")).toBe("#");

      expect(sanitizeHref("#services")).toBe("#services");
      expect(sanitizeHref("/pricing")).toBe("/pricing");
      expect(sanitizeHref("https://wa.me/628123456789")).toBe("https://wa.me/628123456789");
      expect(sanitizeHref("mailto:info@example.com")).toBe("mailto:info@example.com");
      expect(sanitizeHref("")).toBe("");
    });

    it("sanitizeMediaUrl memblokir SVG data URI dan javascript: URL", () => {
      expect(sanitizeMediaUrl("data:image/svg+xml;base64,PHN2Zy8+")).toBe("");
      expect(sanitizeMediaUrl("javascript:alert(1)")).toBe("");
      expect(sanitizeMediaUrl("/assets/cat.png")).toBe("/assets/cat.png");
      expect(sanitizeMediaUrl("https://res.cloudinary.com/demo/image/upload/a.png")).toBe(
        "https://res.cloudinary.com/demo/image/upload/a.png"
      );
    });

    it("sanitizePuckData membersihkan seluruh blok content dan array link bersarang", () => {
      const dirty = {
        content: [
          {
            type: "HeroSection",
            props: {
              id: "hero-1",
              discountHtml: 'Promo<br><img src=x onerror=alert(1)>',
              navLink1Href: "javascript:alert(document.cookie)",
              catImgSrc: "data:image/svg+xml;base64,PHN2Zy8+",
              links: [{ label: "Home", href: "javascript:void(0)" }, { label: "Safe", href: "#home" }],
            },
          },
        ],
      };

      const clean = sanitizePuckData(dirty);
      const props = clean.content[0].props;
      expect(props.discountHtml).toBe("Promo<br />&lt;img src=x onerror=alert(1)&gt;");
      expect(props.navLink1Href).toBe("#");
      expect(props.catImgSrc).toBe("");
      expect(props.links[0].href).toBe("#");
      expect(props.links[1].href).toBe("#home");
    });
  });

  describe("3. Site Quota Check pada Duplicate Site", () => {
    it("POST /api/sites/[id]/duplicate menolak dengan 402 jika kuota maxSites penuh", async () => {
      (requireSiteOwner as any).mockResolvedValue({
        authorized: true,
        user: { id: "user-free" },
        site: {
          id: "site-1",
          title: "My Site",
          businessTypeId: "klinik",
          layoutId: "vetcare",
          themeId: "default",
          themeOverrides: null,
          draftData: { content: [] },
        },
        response: null,
      });
      (checkSiteQuota as any).mockResolvedValue({
        allowed: false,
        currentCount: 1,
        limit: 1,
        plan: { name: "Free" },
      });

      const req = new NextRequest("http://localhost/api/sites/site-1/duplicate", {
        method: "POST",
      });
      const res = await duplicatePost(req, { params: Promise.resolve({ id: "site-1" }) });
      const json = await res.json();

      expect(res.status).toBe(402);
      expect(json.success).toBe(false);
      expect(json.error.code).toBe("QUOTA_EXCEEDED");
      expect(prisma.site.create).not.toHaveBeenCalled();
    });

    it("POST /api/sites/[id]/duplicate berhasil jika kuota masih tersedia", async () => {
      (requireSiteOwner as any).mockResolvedValue({
        authorized: true,
        user: { id: "user-growth" },
        site: {
          id: "site-1",
          title: "My Site",
          businessTypeId: "klinik",
          layoutId: "vetcare",
          themeId: "default",
          themeOverrides: null,
          draftData: { content: [] },
        },
        response: null,
      });
      (checkSiteQuota as any).mockResolvedValue({
        allowed: true,
        currentCount: 1,
        limit: 5,
        plan: { name: "Growth" },
      });
      (prisma.site.create as any).mockResolvedValue({
        id: "site-2",
        title: "Salinan My Site",
        slug: "salinan-my-site-abc123",
      });

      const req = new NextRequest("http://localhost/api/sites/site-1/duplicate", {
        method: "POST",
      });
      const res = await duplicatePost(req, { params: Promise.resolve({ id: "site-1" }) });
      const json = await res.json();

      expect(res.status).toBe(201);
      expect(json.success).toBe(true);
      expect(prisma.site.create).toHaveBeenCalled();
    });
  });
});
