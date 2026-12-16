import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/activity-logger";
import { PATCH as updateEmailHandler } from "@/app/api/user/email/route";
import { PATCH as updatePasswordHandler } from "@/app/api/user/password/route";
import { POST as exportDataHandler } from "@/app/api/user/export-data/route";
import { POST as deleteRequestHandler } from "@/app/api/user/delete-request/route";
import { GET as getActivityLogsHandler } from "@/app/api/activity-logs/route";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { auth } from "@/auth";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;

describe("Phase 2: Activity Logger & UU PDP User Management API", () => {
  let testUser: { id: string; email: string };
  let otherUser: { id: string; email: string };
  const initialEmail = `pdp-user-${Date.now()}@example.com`;
  const otherEmail = `pdp-other-${Date.now()}@example.com`;

  beforeAll(async () => {
    const passwordHash = await bcrypt.hash("oldpassword123", 10);
    testUser = await prisma.user.create({
      data: {
        email: initialEmail,
        name: "PDP Test User",
        passwordHash,
        role: "user",
      },
    });

    otherUser = await prisma.user.create({
      data: {
        email: otherEmail,
        name: "Other User",
        passwordHash,
        role: "user",
      },
    });
  });

  afterAll(async () => {
    await prisma.activityLog.deleteMany({ where: { userId: { in: [testUser.id, otherUser.id] } } });
    await prisma.user.deleteMany({ where: { id: { in: [testUser.id, otherUser.id] } } });
    await prisma.$disconnect();
  });

  describe("2.7 ActivityLogger & ActivityLog API", () => {
    it("Dapat mencatat aktivitas ke tabel ActivityLog", async () => {
      await logActivity(testUser.id, "TEST_ACTIVITY", { key: "value" });

      const log = await prisma.activityLog.findFirst({
        where: { userId: testUser.id, activity: "TEST_ACTIVITY" },
      });

      expect(log).not.toBeNull();
      expect(log?.activity).toBe("TEST_ACTIVITY");
    });

    it("GET /api/activity-logs mengembalikan log milik pengguna", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: initialEmail, role: "user" },
      });

      const req = new Request("http://localhost/api/activity-logs");
      const res = await getActivityLogsHandler(req);
      expect(res.status).toBe(200);

      const json = await res.json();
      expect(json.success).toBe(true);
      expect(Array.isArray(json.data)).toBe(true);
      expect(json.data.length).toBeGreaterThan(0);
    });
  });

  describe("2.6 UU PDP: Update Email (PATCH /api/user/email)", () => {
    it("Gagal jika email baru sudah digunakan akun lain -> 409", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: initialEmail, role: "user" },
      });

      const req = new Request("http://localhost/api/user/email", {
        method: "PATCH",
        body: JSON.stringify({ newEmail: otherEmail }),
      });
      const res = await updateEmailHandler(req);
      expect(res.status).toBe(409);
    });

    it("Sukses memperbarui email jika belum terpakai -> 200", async () => {
      const newEmail = `updated-${Date.now()}@example.com`;
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: initialEmail, role: "user" },
      });

      const req = new Request("http://localhost/api/user/email", {
        method: "PATCH",
        body: JSON.stringify({ newEmail }),
      });
      const res = await updateEmailHandler(req);
      expect(res.status).toBe(200);

      const json = await res.json();
      expect(json.success).toBe(true);
      expect(json.data.email).toBe(newEmail);

      const updatedInDb = await prisma.user.findUnique({ where: { id: testUser.id } });
      expect(updatedInDb?.email).toBe(newEmail);
      testUser.email = newEmail;
    });
  });

  describe("2.6 UU PDP: Update Password (PATCH /api/user/password)", () => {
    it("Gagal jika password lama tidak cocok -> 400", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: testUser.email, role: "user" },
      });

      const req = new Request("http://localhost/api/user/password", {
        method: "PATCH",
        body: JSON.stringify({ currentPassword: "wrongpassword", newPassword: "newpassword123" }),
      });
      const res = await updatePasswordHandler(req);
      expect(res.status).toBe(400);
    });

    it("Sukses mengubah password dengan password lama yang benar -> 200", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: testUser.email, role: "user" },
      });

      const req = new Request("http://localhost/api/user/password", {
        method: "PATCH",
        body: JSON.stringify({ currentPassword: "oldpassword123", newPassword: "newpassword123" }),
      });
      const res = await updatePasswordHandler(req);
      expect(res.status).toBe(200);

      const updatedUser = await prisma.user.findUnique({ where: { id: testUser.id } });
      expect(await bcrypt.compare("newpassword123", updatedUser!.passwordHash!)).toBe(true);
    });
  });

  describe("2.6 UU PDP: Export Data (POST /api/user/export-data)", () => {
    it("Mengembalikan file JSON data pribadi lengkap user -> 200", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: testUser.email, role: "user" },
      });

      const res = await exportDataHandler();
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toBe("application/json");

      const json = await res.json();
      expect(json.format).toBe("UU PDP Data Export");
      expect(json.profile.id).toBe(testUser.id);
      expect(Array.isArray(json.sites)).toBe(true);
      expect(Array.isArray(json.activityLogs)).toBe(true);
    });
  });

  describe("2.6 UU PDP: Request Account Deletion (POST /api/user/delete-request)", () => {
    it("Mengisi deletionRequestedAt saat permohonan berhasil -> 200", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: testUser.id, email: testUser.email, role: "user" },
      });

      const req = new Request("http://localhost/api/user/delete-request", {
        method: "POST",
        body: JSON.stringify({ confirmation: true, password: "newpassword123" }),
      });
      const res = await deleteRequestHandler(req);
      expect(res.status).toBe(200);

      const user = await prisma.user.findUnique({ where: { id: testUser.id } });
      expect(user?.deletionRequestedAt).not.toBeNull();
    });
  });
});
