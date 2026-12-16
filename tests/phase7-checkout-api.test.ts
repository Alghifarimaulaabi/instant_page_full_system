import { describe, it, expect, beforeEach, vi } from "vitest";

// Mocking NextAuth session
vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

// Mocking Midtrans helper
vi.mock("@/lib/midtrans", () => ({
  createSnapTransaction: vi.fn().mockResolvedValue({
    snapToken: "mock-snap-token-12345",
    snapUrl: "https://app.sandbox.midtrans.com/snap/v1/transactions/mock-snap-token-12345",
  }),
}));

// Mocking Activity Logger
vi.mock("@/lib/activity-logger", () => ({
  logActivity: vi.fn().mockResolvedValue(true),
}));

// Mocking Prisma
vi.mock("@/lib/prisma", () => ({
  prisma: {
    subscription: {
      findFirst: vi.fn(),
      create: vi.fn(),
    },
    invoice: {
      create: vi.fn(),
      update: vi.fn(),
    },
  },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { POST } from "@/app/api/billing/checkout/route";
import { NextRequest } from "next/server";

const mockAuth = auth as unknown as ReturnType<typeof vi.fn>;
const mockSubscriptionFindFirst = prisma.subscription.findFirst as unknown as ReturnType<typeof vi.fn>;
const mockSubscriptionCreate = prisma.subscription.create as unknown as ReturnType<typeof vi.fn>;
const mockInvoiceCreate = prisma.invoice.create as unknown as ReturnType<typeof vi.fn>;
const mockInvoiceUpdate = prisma.invoice.update as unknown as ReturnType<typeof vi.fn>;

describe("Phase 7.2 — POST /api/billing/checkout Endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mengembalikan 401 jika pengguna belum terautentikasi", async () => {
    mockAuth.mockResolvedValue(null);

    const req = new NextRequest("http://localhost:3000/api/billing/checkout", {
      method: "POST",
      body: JSON.stringify({ plan: "growth" }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(401);
    expect(json.success).toBe(false);
    expect(json.error.code).toBe("UNAUTHORIZED");
  });

  it("mengembalikan 400 jika paket tidak valid (misal: 'unknown_plan')", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "user-123", email: "user@example.com" },
    });

    const req = new NextRequest("http://localhost:3000/api/billing/checkout", {
      method: "POST",
      body: JSON.stringify({ plan: "unknown_plan" }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error.code).toBe("BAD_REQUEST");
  });

  it("berhasil memproses checkout paket 'starter' (99rb/3bln) dan mengembalikan snapToken & snapUrl", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "user-123", name: "User Test", email: "user@example.com" },
    });

    mockSubscriptionFindFirst.mockResolvedValue(null);
    mockSubscriptionCreate.mockResolvedValue({
      id: "sub-123",
      userId: "user-123",
      plan: "starter",
      status: "pending",
    });

    mockInvoiceCreate.mockResolvedValue({
      id: "inv-123",
      subscriptionId: "sub-123",
      midtransOrderId: "INV-123456",
      amount: 99000,
      status: "pending",
    });

    mockInvoiceUpdate.mockResolvedValue({
      id: "inv-123",
      snapToken: "mock-snap-token-12345",
      snapUrl: "https://app.sandbox.midtrans.com/snap/v1/transactions/mock-snap-token-12345",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/checkout", {
      method: "POST",
      body: JSON.stringify({ plan: "starter" }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.snapToken).toBe("mock-snap-token-12345");
    expect(json.data.snapUrl).toContain("mock-snap-token-12345");
    expect(json.data.amount).toBe(99000);
    expect(json.data.plan.id).toBe("starter");
  });

  it("berhasil memproses checkout paket 'growth' (249rb/3bln) dan mengembalikan snapToken & snapUrl", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "user-123", name: "User Test", email: "user@example.com" },
    });

    mockSubscriptionFindFirst.mockResolvedValue(null);
    mockSubscriptionCreate.mockResolvedValue({
      id: "sub-123",
      userId: "user-123",
      plan: "growth",
      status: "pending",
    });

    mockInvoiceCreate.mockResolvedValue({
      id: "inv-123",
      subscriptionId: "sub-123",
      midtransOrderId: "INV-123456",
      amount: 249000,
      status: "pending",
    });

    mockInvoiceUpdate.mockResolvedValue({
      id: "inv-123",
      snapToken: "mock-snap-token-12345",
      snapUrl: "https://app.sandbox.midtrans.com/snap/v1/transactions/mock-snap-token-12345",
    });

    const req = new NextRequest("http://localhost:3000/api/billing/checkout", {
      method: "POST",
      body: JSON.stringify({ plan: "growth" }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.amount).toBe(249000);
    expect(json.data.plan.id).toBe("growth");
  });
});
