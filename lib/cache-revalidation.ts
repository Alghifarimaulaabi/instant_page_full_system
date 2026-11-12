import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";

/**
 * Revalidates public landing page ISR/data cache for a single site slug.
 */
export function revalidateSiteCache(slug?: string | null): void {
  if (!slug) return;
  try {
    revalidateTag(`site:${slug}`, { expire: 0 });
    revalidateTag(`site-${slug}`, { expire: 0 });
    revalidatePath(`/${slug}`);
    revalidatePath(`/p/${slug}`);
  } catch (err) {
    console.warn(`[CacheRevalidation] Note for slug ${slug}:`, err);
  }
}

/**
 * Revalidates public landing page ISR/data cache for all sites owned by a user
 * whenever their subscription plan, trial status, or branding entitlement changes.
 */
export async function revalidateUserSitesCache(userId: string): Promise<void> {
  try {
    const sites = await prisma.site.findMany({
      where: { userId },
      select: { slug: true },
    });

    for (const site of sites) {
      revalidateSiteCache(site.slug);
    }
  } catch (err) {
    console.warn("[CacheRevalidation] Failed to query user sites for revalidation:", err);
  }
}
