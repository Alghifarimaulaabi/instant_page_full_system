import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";
import { z } from "zod";
import { getUserActivePlan } from "@/lib/domain/plans";

// Validasi nomor HP Indonesia — maks 15 digit total
const PHONE_REGEX = /^(\+?62|0)[8][0-9]{7,12}$/;

const leadSchema = z.object({
  siteId: z.string().uuid("siteId tidak valid"),
  name: z.string().min(2, "Nama minimal 2 karakter").max(100),
  phone: z.string().min(1, "Nomor HP wajib diisi").refine(
    (p) => PHONE_REGEX.test(p.replace(/[\s\-]/g, "")),
    "Format nomor HP tidak valid (gunakan format 08xx atau +628xx)"
  ),
  message: z.string().max(1000).optional(),
  payload: z.record(z.string(), z.unknown()).optional(),
  _hp: z.string().max(0, "Terdeteksi sebagai bot").optional(),
  _ts: z.number().optional(),
});

// GET /api/leads — fetch semua leads dari semua situs user (untuk dashboard utama)
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Sesi tidak valid", 401);
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const format = searchParams.get("format");
    const search = searchParams.get("search") || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const pageSize = Math.min(100, Math.max(10, parseInt(searchParams.get("pageSize") || "50", 10)));

    if (format === "csv") {
      const plan = await getUserActivePlan(session.user.id);
      if (!plan || !plan.leadExportAllowed) {
        return errorResponse(
          "FORBIDDEN",
          "Fitur Ekspor Data Prospek (CSV) hanya tersedia untuk paket Growth dan Pro. Silakan upgrade paket langganan Anda.",
          403
        );
      }
    }

    const userSites = await prisma.site.findMany({
      where: { userId: session.user.id },
      select: { id: true },
    });

    const siteIds = userSites.map((s) => s.id);

    // Early return jika user belum punya situs
    if (siteIds.length === 0) {
      if (format === "csv") {
        const headers = ["ID", "Nama", "Telepon", "Pesan", "Landing Page", "Status", "Tanggal"];
        return new Response(headers.join(","), {
          status: 200,
          headers: {
            "Content-Type": "text/csv",
            "Content-Disposition": `attachment; filename="leads_semua_${Date.now()}.csv"`,
          },
        });
      }
      return successResponse({ leads: [], total: 0, page, pageSize });
    }

    // Build WHERE dengan filter di database — bukan di memory
    const where = {
      siteId: { in: siteIds },
      ...(status && status !== "all" ? { status } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" as const } },
              { phone: { contains: search, mode: "insensitive" as const } },
              { site: { title: { contains: search, mode: "insensitive" as const } } },
            ],
          }
        : {}),
    };

    // Export CSV — ambil semua tanpa paginasi
    if (format === "csv") {
      const all = await prisma.lead.findMany({
        where,
        include: { site: { select: { title: true, slug: true } } },
        orderBy: { createdAt: "desc" },
      });
      const headers = ["ID", "Nama", "Telepon", "Pesan", "Landing Page", "Status", "Tanggal"];
      const rows = all.map((l) => [
        l.id,
        `"${l.name || ""}"`,
        `"${l.phone || ""}"`,
        `"${(l.message || "").replace(/"/g, '""')}"`,
        `"${l.site?.title || ""}"`,
        l.status,
        new Date(l.createdAt).toLocaleString("id-ID"),
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      return new Response(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="leads_semua_${Date.now()}.csv"`,
        },
      });
    }

    // Paginasi yang benar — count + slice di database
    const [total, leads] = await Promise.all([
      prisma.lead.count({ where }),
      prisma.lead.findMany({
        where,
        include: { site: { select: { title: true, slug: true } } },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    return successResponse({ leads, total, page, pageSize });
  } catch (error) {
    console.error("[GET_LEADS_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data leads", 500);
  }
}



// POST /api/leads — submit lead dari halaman publik (form kontak)
export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";

    const { success, headers } = checkRateLimit(`lead_${ip}`, 3, 60000);
    if (!success) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "RATE_LIMIT", message: "Terlalu banyak percobaan. Silakan coba lagi dalam 1 menit." } },
        { status: 429, headers }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "BAD_REQUEST", message: "Content-Type tidak valid" } },
        { status: 400 }
      );
    }

    const body = await req.json();
    const validated = leadSchema.parse(body);

    // Honeypot — bot diam-diam ditolak
    if (validated._hp && validated._hp.length > 0) {
      return NextResponse.json({ success: true, data: { id: "rejected" } }, { status: 201 });
    }

    // Timestamp — submit < 3 detik dianggap bot
    if (validated._ts) {
      const elapsed = Date.now() - validated._ts;
      if (elapsed < 3000) {
        return NextResponse.json({ success: true, data: { id: "rejected" } }, { status: 201 });
      }
    }

    const site = await prisma.site.findUnique({
      where: { id: validated.siteId },
      include: { user: { select: { email: true, leadNotifEnabled: true } } },
    });

    if (!site || site.status === "suspended") {
      return NextResponse.json(
        { success: false, data: null, error: { code: "NOT_FOUND", message: "Situs tidak ditemukan" } },
        { status: 404 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        siteId: validated.siteId,
        name: validated.name,
        phone: validated.phone,
        message: validated.message,
        payload: (validated.payload ?? undefined) as any,
        status: "new",
      },
    });

    // Email notif hanya jika user aktifkan
    if (site.user?.email && site.user.leadNotifEnabled) {
      import("@/lib/mail").then(({ sendLeadNotificationEmail }) => {
        sendLeadNotificationEmail(site.user.email!, site.title, {
          name: validated.name,
          phone: validated.phone,
          message: validated.message || "",
        });
      }).catch((e) => console.error("Email notif error:", e));
    }

    return NextResponse.json(
      { success: true, data: { id: lead.id } },
      { status: 201, headers }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "BAD_REQUEST", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("[POST_LEAD_ERROR]", error);
    return NextResponse.json(
      { success: false, data: null, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan sistem" } },
      { status: 500 }
    );
  }
}
