import { prisma } from "@/lib/prisma";

export type PlanId = "starter" | "growth" | "pro";

export interface PlanConfig {
  id: PlanId;
  name: string;
  price: number; // Dalam IDR (99000, 249000, 799000)
  interval: "3_months" | "year";
  intervalLabel: string;
  description: string;
  maxSites: number; // Batas total situs yang boleh dibuat/disimpan oleh user
  maxPublishedSites: number; // Batas total situs yang boleh status 'published' (online)
  customDomainAllowed: boolean;
  leadExportAllowed: boolean;
  analyticsAllowed: boolean;
  prioritySupport: boolean;
  maxMediaStorageMb: number;
}

export const PLAN_CONFIGS: Record<PlanId, PlanConfig> = {
  starter: {
    id: "starter",
    name: "Starter",
    price: 99000,
    interval: "3_months",
    intervalLabel: "3 bulan",
    description: "Cocok untuk mencoba dan membangun landing page pertama Anda",
    maxSites: 1,
    maxPublishedSites: 1,
    customDomainAllowed: false,
    leadExportAllowed: true,
    analyticsAllowed: false,
    prioritySupport: false,
    maxMediaStorageMb: 100,
  },
  growth: {
    id: "growth",
    name: "Growth",
    price: 249000,
    interval: "3_months",
    intervalLabel: "3 bulan",
    description: "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page",
    maxSites: 5,
    maxPublishedSites: 5,
    customDomainAllowed: true,
    leadExportAllowed: true,
    analyticsAllowed: true,
    prioritySupport: false,
    maxMediaStorageMb: 500,
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 799000,
    interval: "year",
    intervalLabel: "tahun",
    description: "Untuk agensi & bisnis profesional tanpa batasan kuota berlebihan",
    maxSites: 20,
    maxPublishedSites: 20,
    customDomainAllowed: true,
    leadExportAllowed: true,
    analyticsAllowed: true,
    prioritySupport: true,
    maxMediaStorageMb: 2000,
  },
};

/**
 * Normalisasi ID paket (case-insensitive & pemetaan alias).
 * - "business" / "enterprise" -> "pro"
 * - "starter" / "growth" / "pro" -> id masing-masing
 * - fallback -> "starter"
 */
export function normalizePlanId(planId?: string | null): PlanId {
  if (!planId) return "starter";
  const clean = planId.trim().toLowerCase();
  if (clean === "growth") return "growth";
  if (clean === "pro") return "pro";
  if (clean === "starter") return "starter";
  if (clean === "business" || clean === "enterprise" || clean.includes("business") || clean.includes("enterprise")) {
    return "pro";
  }
  if (clean in PLAN_CONFIGS) {
    return clean as PlanId;
  }
  return "starter";
}

/**
 * Ambil konfigurasi paket berdasarkan planId.
 * Jika planId tidak valid, fallback ke paket 'starter'.
 */
export function getPlanConfig(planId?: string | null): PlanConfig {
  const normalized = normalizePlanId(planId);
  return PLAN_CONFIGS[normalized] || PLAN_CONFIGS.starter;
}

/**
 * Hitung tanggal kedaluwarsa langganan berdasarkan paket.
 * - starter / growth: 3 bulan (+90 hari)
 * - pro: 1 tahun (+365 hari)
 */
export function calculateSubscriptionPeriodEnd(paidDate: Date = new Date(), planId?: string | null): Date {
  const plan = getPlanConfig(planId);
  const baseTime = paidDate.getTime();
  if (plan.interval === "year") {
    return new Date(baseTime + 365 * 24 * 60 * 60 * 1000);
  }
  // 3 bulan = 90 hari
  return new Date(baseTime + 90 * 24 * 60 * 60 * 1000);
}

/**
 * Ambil paket aktif user dari database.
 * Jika user tidak memiliki langganan berbayar ber-status 'active' yang belum kedaluwarsa,
 * maka mengembalikan null (user belum berlangganan paket apapun).
 */
export async function getUserActivePlan(userId: string): Promise<PlanConfig | null> {
  const sub = await prisma.subscription.findFirst({
    where: {
      userId,
      status: "active",
      OR: [
        { currentPeriodEnd: null },
        { currentPeriodEnd: { gte: new Date() } },
      ],
    },
    orderBy: [
      { updatedAt: "desc" },
      { createdAt: "desc" },
    ],
  });

  if (!sub) {
    return null;
  }

  return getPlanConfig(sub.plan);
}

/**
 * Periksa apakah user berhak membuat situs baru berdasarkan kuota `maxSites`.
 */
export async function checkSiteQuota(
  userId: string,
  existingPlan?: PlanConfig | null
): Promise<{
  allowed: boolean;
  currentCount: number;
  limit: number;
  plan: PlanConfig | null;
}> {
  const plan = existingPlan !== undefined ? existingPlan : (await getUserActivePlan(userId));

  const currentCount = await prisma.site.count({
    where: {
      userId,
      status: { notIn: ["archived"] },
    },
  });

  if (!plan) {
    return {
      allowed: false,
      currentCount,
      limit: 0,
      plan: null,
    };
  }

  return {
    allowed: currentCount < plan.maxSites,
    currentCount,
    limit: plan.maxSites,
    plan,
  };
}

/**
 * Periksa apakah user berhak mem-publish situs baru berdasarkan kuota `maxPublishedSites`.
 */
export async function checkPublishQuota(
  userId: string,
  targetSiteId?: string,
  existingPlan?: PlanConfig | null
): Promise<{
  allowed: boolean;
  currentPublishedCount: number;
  limit: number;
  plan: PlanConfig | null;
}> {
  const plan = existingPlan !== undefined ? existingPlan : (await getUserActivePlan(userId));

  const currentPublishedCount = await prisma.site.count({
    where: {
      userId,
      status: "published",
    },
  });

  if (!plan) {
    return {
      allowed: false,
      currentPublishedCount,
      limit: 0,
      plan: null,
    };
  }

  if (targetSiteId) {
    const existing = await prisma.site.findUnique({
      where: { id: targetSiteId },
      select: { status: true },
    });
    if (existing?.status === "published") {
      return { allowed: true, currentPublishedCount, limit: plan.maxPublishedSites, plan };
    }
  }

  return {
    allowed: currentPublishedCount < plan.maxPublishedSites,
    currentPublishedCount,
    limit: plan.maxPublishedSites,
    plan,
  };
}
