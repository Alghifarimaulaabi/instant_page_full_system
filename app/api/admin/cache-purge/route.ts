import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/require-admin";
import { successResponse, errorResponse } from "@/lib/api-response";
import { logActivity } from "@/lib/activity-logger";

const cachePurgeSchema = z.object({
  slug: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized || !adminCheck.user) {
      return adminCheck.response;
    }

    const body = await req.json().catch(() => ({}));
    const validation = cachePurgeSchema.safeParse(body);

    const slug = validation.success ? validation.data.slug : undefined;

    if (slug) {
      (revalidateTag as any)(`site:${slug}`);
    } else {
      (revalidateTag as any)("public-sites");
    }

    await logActivity(adminCheck.user.id, "ADMIN_CACHE_PURGE", { slug: slug || "all" });

    return successResponse({
      purged: true,
      target: slug ? `site:${slug}` : "public-sites",
    });
  } catch (error) {
    console.error("POST /api/admin/cache-purge error:", error);
    return errorResponse("SERVER_ERROR", "Gagal membersihkan cache", 500);
  }
}
