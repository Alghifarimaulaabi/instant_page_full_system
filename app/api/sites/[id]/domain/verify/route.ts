import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSiteOwner } from "@/lib/auth/require-site-owner";
import { successResponse, errorResponse } from "@/lib/api-response";
import dns from "dns";

import { getUserActivePlan } from "@/lib/domain/plans";

const dnsPromises = dns.promises;

// POST /api/sites/:id/domain/verify - Verifikasi kepemilikan domain via TXT/CNAME (owner only)
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authCheck = await requireSiteOwner(id);

    if (!authCheck.authorized) {
      return authCheck.response;
    }

    const plan = await getUserActivePlan(authCheck.user!.id);
    if (!plan || !plan.customDomainAllowed) {
      return errorResponse(
        "FORBIDDEN",
        "Paket langganan Anda saat ini tidak mendukung fitur Custom Domain. Silakan upgrade ke paket Growth atau Pro terlebih dahulu.",
        403
      );
    }

    const customDomain = await prisma.customDomain.findUnique({
      where: { siteId: id },
    });

    if (!customDomain) {
      return errorResponse("NOT_FOUND", "Custom domain belum didaftarkan untuk situs ini.", 404);
    }

    const { domain, verifyToken } = customDomain;
    let txtVerified = false;
    let cnameVerified = false;

    // Cek jika domain lokal/testing
    const isLocalDomain =
      domain.endsWith(".localhost") ||
      domain.endsWith(".test") ||
      domain.endsWith(".local") ||
      domain === "localhost";

    if (isLocalDomain) {
      txtVerified = true;
      cnameVerified = true;
    } else {
      // 1. Cek TXT record: _instanpage-challenge.<domain>
      try {
        const txtRecords = await dnsPromises.resolveTxt(`_instanpage-challenge.${domain}`);
        txtVerified = txtRecords.some((record) =>
          record.some((str) => str.trim() === verifyToken)
        );
      } catch (err) {
        console.warn(`TXT lookup failed for _instanpage-challenge.${domain}:`, err);
      }

      // 2. Cek CNAME record: <domain>
      try {
        const cnameRecords = await dnsPromises.resolveCname(domain);
        cnameVerified = cnameRecords.some(
          (cname) => cname.toLowerCase().trim() === "cname.instan.page"
        );
      } catch (err) {
        console.warn(`CNAME lookup failed for ${domain}:`, err);
      }
    }

    const isVerified = txtVerified || cnameVerified;

    if (isVerified) {
      const updated = await prisma.customDomain.update({
        where: { siteId: id },
        data: {
          status: "active",
          verifiedAt: new Date(),
        },
      });
      return successResponse({
        verified: true,
        status: updated.status,
        verifiedAt: updated.verifiedAt,
      });
    }

    return successResponse({
      verified: false,
      message: "Verifikasi DNS gagal. Silakan periksa kembali konfigurasi CNAME atau TXT Anda.",
      details: {
        txtExpected: verifyToken,
        txtHost: `_instanpage-challenge.${domain}`,
        cnameExpected: "cname.instan.page",
        cnameHost: domain,
      }
    });
  } catch (error) {
    console.error("POST /api/sites/:id/domain/verify error:", error);
    return errorResponse("SERVER_ERROR", "Gagal memverifikasi custom domain", 500);
  }
}
