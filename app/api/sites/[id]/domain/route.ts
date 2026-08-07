import { NextRequest } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import { getUserActivePlan } from "@/lib/domain/plans";

const domainSchema = z.object({
  domain: z.string()
    .min(3, "Domain minimal 3 karakter")
    .max(255, "Domain maksimal 255 karakter")
    .refine(
      (val) => /^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,8}$/i.test(val),
      "Format domain tidak valid (contoh: domainku.com atau sub.domainku.com)"
    )
});

// GET /api/sites/:id/domain - Dapatkan data custom domain situs (owner only)
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    const domainRecord = await prisma.customDomain.findUnique({
      where: { siteId: id },
    });

    return successResponse(domainRecord);
  } catch (error) {
    console.error("GET /api/sites/:id/domain error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil data custom domain", 500);
  }
}

// POST /api/sites/:id/domain - Daftarkan/ubah custom domain (owner only)
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    // TODO: Aktifkan kembali setelah testing selesai
    // Periksa kuota fitur plan kustom domain
    // const plan = await getUserActivePlan(authCheck.user!.id);
    // if (!plan.customDomainAllowed) {
    //   return errorResponse(
    //     "FORBIDDEN",
    //     "Paket langganan Anda saat ini tidak mendukung fitur Custom Domain. Silakan upgrade terlebih dahulu.",
    //     403
    //   );
    // }

    const body = await req.json().catch(() => ({}));
    const validation = domainSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        "INVALID_INPUT",
        validation.error.issues[0]?.message || "Format domain tidak valid",
        400,
        validation.error.format()
      );
    }

    const normalizedDomain = validation.data.domain.toLowerCase().trim();

    // Pastikan tidak digunakan oleh situs/siteId lain
    const existing = await prisma.customDomain.findUnique({
      where: { domain: normalizedDomain },
    });

    if (existing && existing.siteId !== id) {
      return errorResponse(
        "CONFLICT",
        "Domain ini sudah terdaftar di landing page lain. Gunakan domain lain.",
        409
      );
    }

    // Buat verify token unik untuk ownership challenge
    const verifyToken = `instanpage-verify-${nanoid(16)}`;

    const domainRecord = await prisma.customDomain.upsert({
      where: { siteId: id },
      create: {
        siteId: id,
        domain: normalizedDomain,
        verifyToken,
        status: "pending",
      },
      update: {
        domain: normalizedDomain,
        verifyToken,
        status: "pending",
        verifiedAt: null,
      },
    });

    return successResponse(domainRecord);
  } catch (error) {
    console.error("POST /api/sites/:id/domain error:", error);
    return errorResponse("SERVER_ERROR", "Gagal mendaftarkan custom domain", 500);
  }
}

// DELETE /api/sites/:id/domain - Hapus custom domain (owner only)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    await prisma.customDomain.delete({
      where: { siteId: id },
    }).catch(() => {}); // Abaikan jika record memang tidak ada

    return successResponse({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/sites/:id/domain error:", error);
    return errorResponse("SERVER_ERROR", "Gagal menghapus custom domain", 500);
  }
}
