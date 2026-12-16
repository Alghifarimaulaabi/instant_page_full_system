import { describe, it, expect, beforeEach, vi } from "vitest";
import crypto from "crypto";

// Set environment variable untuk tes
process.env.MIDTRANS_SERVER_KEY = "test-server-key-123";

// Mocking Activity Logger
vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    invoice: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    subscription: {
      update: vi.fn(),
    },
    $transaction: vi.fn().mockImplementation((promises) => Promise.all(promises)),
  },
}));

import { prisma } from "@/lib/prisma";
import { POST } from "@/app/api/webhooks/midtrans/route";
import { NextRequest } from "next/server";

const mockInvoiceFindUnique = prisma.invoice.findUnique as unknown as ReturnType<typeof vi.fn>;

function generateSignature(orderId: string, statusCode: string, grossAmount: string): string {
  const raw = `${orderId}${statusCode}${grossAmount}${process.env.MIDTRANS_SERVER_KEY}`;
  return crypto.createHash("sha512").update(raw).digest("hex");
}

describe("Phase 7.3 — POST /api/webhooks/midtrans Endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mengembalikan 400 jika signature key tidak cocok", async () => {
    const body = {
      order_id: "ORDER-100",
      status_code: "200",
      gross_amount: "99000",
      signature_key: "invalid-signature-hash",
      transaction_status: "settlement",
    };

    const req = new NextRequest("http://localhost:3000/api/webhooks/midtrans", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error.code).toBe("INVALID_SIGNATURE");
  });

  it("mengembalikan 200 dan pesan aman jika invoice tidak ditemukan", async () => {
    const orderId = "ORDER-404";
    const statusCode = "200";
    const grossAmount = "99000";
    const signatureKey = generateSignature(orderId, statusCode, grossAmount);

    mockInvoiceFindUnique.mockResolvedValue(null);

    const body = {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      signature_key: signatureKey,
      transaction_status: "settlement",
    };

    const req = new NextRequest("http://localhost:3000/api/webhooks/midtrans", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toContain("Invoice tidak ditemukan");
  });

  it("mengendalikan transaksi idempoten jika invoice sudah ber-status 'paid'", async () => {
    const orderId = "ORDER-PAID";
    const statusCode = "200";
    const grossAmount = "99000";
    const signatureKey = generateSignature(orderId, statusCode, grossAmount);

    mockInvoiceFindUnique.mockResolvedValue({
      id: "inv-paid",
      subscriptionId: "sub-paid",
      midtransOrderId: orderId,
      status: "paid",
      subscription: { id: "sub-paid", userId: "user-1", plan: "growth" },
    });

    const body = {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      signature_key: signatureKey,
      transaction_status: "settlement",
    };

    const req = new NextRequest("http://localhost:3000/api/webhooks/midtrans", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toContain("idempotent");
  });

  it("berhasil memproses 'settlement' -> mengaktifkan Subscription ke 'active' & Invoice ke 'paid'", async () => {
    const orderId = "ORDER-SUCCESS";
    const statusCode = "200";
    const grossAmount = "99000";
    const signatureKey = generateSignature(orderId, statusCode, grossAmount);

    mockInvoiceFindUnique.mockResolvedValue({
      id: "inv-1",
      subscriptionId: "sub-1",
      midtransOrderId: orderId,
      amount: 99000,
      status: "pending",
      subscription: { id: "sub-1", userId: "user-1", plan: "growth" },
    });

    const body = {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      signature_key: signatureKey,
      transaction_status: "settlement",
      settlement_time: "2026-08-04 10:00:00",
    };

    const req = new NextRequest("http://localhost:3000/api/webhooks/midtrans", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toContain("berhasil diproses");
    expect(prisma.$transaction).toHaveBeenCalled();
  });

  it("berhasil memproses 'expire' -> menandai Invoice ke 'failed' & Subscription ke 'expired'", async () => {
    const orderId = "ORDER-EXPIRED";
    const statusCode = "200";
    const grossAmount = "99000";
    const signatureKey = generateSignature(orderId, statusCode, grossAmount);

    mockInvoiceFindUnique.mockResolvedValue({
      id: "inv-2",
      subscriptionId: "sub-2",
      midtransOrderId: orderId,
      amount: 99000,
      status: "pending",
      subscription: { id: "sub-2", userId: "user-2", plan: "growth" },
    });

    const body = {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      signature_key: signatureKey,
      transaction_status: "expire",
    };

    const req = new NextRequest("http://localhost:3000/api/webhooks/midtrans", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toContain("failed");
    expect(prisma.$transaction).toHaveBeenCalled();
  });
});
