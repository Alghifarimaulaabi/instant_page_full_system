/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { NextRequest } from "next/server";

const mockSnapStatus = vi.fn();

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

vi.mock("midtrans-client", () => {
  return {
    default: {
      Snap: class MockSnap {
        transaction = {
          status: mockSnapStatus,
        };
      },
    },
  };
});

vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

vi.mock("@/lib/cache-revalidation", () => ({
  revalidateUserSitesCache: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    invoice: {
      findUnique: vi.fn(),
      findMany: vi.fn(),
      update: vi.fn(),
    },
    subscription: {
      updateMany: vi.fn(),
      update: vi.fn(),
    },
    $transaction: vi.fn().mockImplementation((promises) => Promise.all(promises)),
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidateUserSitesCache } from "@/lib/cache-revalidation";
import { POST } from "@/app/api/billing/sync-status/route";

describe("POST /api/billing/sync-status Security & Functionality", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mengembalikan 401 jika user belum login", async () => {
    (auth as any).mockResolvedValue(null);

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({ orderId: "INV-1" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it("mengembalikan 404 jika invoice tidak ditemukan", async () => {
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (prisma.invoice.findUnique as any).mockResolvedValue(null);

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({
        orderId: "INV-MISSING",
        callbackResult: { transaction_status: "settlement", status_code: "200" },
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(404);
    expect(mockSnapStatus).not.toHaveBeenCalled();
  });

  it("mengembalikan 403 jika invoice milik user lain (cegah IDOR)", async () => {
    (auth as any).mockResolvedValue({ user: { id: "attacker-user" } });
    (prisma.invoice.findUnique as any).mockResolvedValue({
      id: "inv-1",
      midtransOrderId: "INV-VICTIM",
      status: "pending",
      subscription: { userId: "victim-user" },
    });

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({
        orderId: "INV-VICTIM",
        callbackResult: { transaction_status: "settlement", status_code: "200" },
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
    expect(mockSnapStatus).not.toHaveBeenCalled();
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("mengabaikan callbackResult palsu dari client jika server Midtrans menyatakan masih pending", async () => {
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (prisma.invoice.findUnique as any)
      .mockResolvedValueOnce({
        id: "inv-1",
        midtransOrderId: "INV-1",
        status: "pending",
        subscription: { userId: "user-1" },
      })
      .mockResolvedValueOnce({
        id: "inv-1",
        subscriptionId: "sub-1",
        midtransOrderId: "INV-1",
        amount: 249000,
        status: "pending",
        subscription: { id: "sub-1", userId: "user-1", plan: "growth" },
      });

    mockSnapStatus.mockResolvedValue({
      order_id: "INV-1",
      transaction_status: "pending",
      gross_amount: "249000.00",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({
        orderId: "INV-1",
        callbackResult: { transaction_status: "settlement", status_code: "200" },
      }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.status).toBe("pending");
    expect(mockSnapStatus).toHaveBeenCalledWith("INV-1");
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("mengaktifkan paket saat server Midtrans mengonfirmasi settlement dengan nominal cocok", async () => {
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (prisma.invoice.findUnique as any)
      .mockResolvedValueOnce({
        id: "inv-1",
        midtransOrderId: "INV-1",
        status: "pending",
        subscription: { userId: "user-1" },
      })
      .mockResolvedValueOnce({
        id: "inv-1",
        subscriptionId: "sub-1",
        midtransOrderId: "INV-1",
        amount: 249000,
        status: "pending",
        subscription: { id: "sub-1", userId: "user-1", plan: "growth" },
      });

    (prisma.subscription.updateMany as any).mockResolvedValue({ count: 0 });
    (prisma.invoice.update as any).mockResolvedValue({
      id: "inv-1",
      status: "paid",
    });
    (prisma.subscription.update as any).mockResolvedValue({
      id: "sub-1",
      status: "active",
    });

    mockSnapStatus.mockResolvedValue({
      order_id: "INV-1",
      transaction_status: "settlement",
      gross_amount: "249000.00",
      settlement_time: "2026-11-16 14:40:00",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({
        orderId: "INV-1",
        callbackResult: { transaction_status: "settlement", status_code: "200" },
      }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.status).toBe("paid");
    expect(mockSnapStatus).toHaveBeenCalledWith("INV-1");
    expect(prisma.$transaction).toHaveBeenCalled();
    expect(revalidateUserSitesCache).toHaveBeenCalledWith("user-1");
  });

  it("menolak aktivasi jika gross_amount dari Midtrans tidak cocok dengan nominal invoice", async () => {
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (prisma.invoice.findUnique as any)
      .mockResolvedValueOnce({
        id: "inv-1",
        midtransOrderId: "INV-1",
        status: "pending",
        subscription: { userId: "user-1" },
      })
      .mockResolvedValueOnce({
        id: "inv-1",
        subscriptionId: "sub-1",
        midtransOrderId: "INV-1",
        amount: 799000,
        status: "pending",
        subscription: { id: "sub-1", userId: "user-1", plan: "pro" },
      });

    mockSnapStatus.mockResolvedValue({
      order_id: "INV-1",
      transaction_status: "settlement",
      gross_amount: "10000.00",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({ orderId: "INV-1" }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.data.status).toBe("pending");
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("menyinkronkan semua invoice pending milik user ketika orderId tidak diberikan", async () => {
    (auth as any).mockResolvedValue({ user: { id: "user-1" } });
    (prisma.invoice.findMany as any).mockResolvedValue([
      { midtransOrderId: "INV-A" },
    ]);
    (prisma.invoice.findUnique as any).mockResolvedValue({
      id: "inv-a",
      subscriptionId: "sub-a",
      midtransOrderId: "INV-A",
      amount: 99000,
      status: "pending",
      subscription: { id: "sub-a", userId: "user-1", plan: "starter" },
    });
    (prisma.subscription.updateMany as any).mockResolvedValue({ count: 0 });
    (prisma.invoice.update as any).mockResolvedValue({
      id: "inv-a",
      status: "paid",
    });
    (prisma.subscription.update as any).mockResolvedValue({
      id: "sub-a",
      status: "active",
    });
    mockSnapStatus.mockResolvedValue({
      order_id: "INV-A",
      transaction_status: "settlement",
      gross_amount: "99000.00",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/sync-status", {
      method: "POST",
      body: JSON.stringify({}),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.synced).toBe(true);
    expect(mockSnapStatus).toHaveBeenCalledWith("INV-A");
    expect(prisma.$transaction).toHaveBeenCalled();
    expect(revalidateUserSitesCache).toHaveBeenCalledWith("user-1");
  });
});
