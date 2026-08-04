import { prisma } from "@/lib/prisma";

export type PlanId = "starter" | "growth" | "pro";

export interface PlanConfig {
  id: PlanId;
  name: string;
  price: number; // Dalam IDR (misal 0, 99000, 249000)
  interval: "month" | "year";
  description: string;
  maxSites: number; // Batas total situs yang boleh dibuat/disimpan oleh user
  maxPublishedSites: number; // Batas total situs yang boleh status 'published' (online)
  customDomainAllowed: boolean;
  leadExportAllowed: boolean;
  prioritySupport: boolean;
  maxMediaStorageMb: number;
}

export const PLAN_CONFIGS: Record<PlanId, PlanConfig> = {
  starter: {
    id: "starter",
    name: "Starter",
    price: 0,
    interval: "month",
    description: "Cocok untuk mencoba dan membangun landing page pertama Anda",
    maxSites: 1,
    maxPublishedSites: 1,
    customDomainAllowed: false,
    leadExportAllowed: false,
    prioritySupport: false,
    maxMediaStorageMb: 50,
  },
  growth: {
    id: "growth",
    name: "Growth",
    price: 99000,
    interval: "month",
    description: "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page",
    maxSites: 5,
    maxPublishedSites: 5,
    customDomainAllowed: true,
    leadExportAllowed: true,
    prioritySupport: false,
    maxMediaStorageMb: 500,
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 249000,
    interval: "month",
    description: "Untuk agensi & bisnis profesional tanpa batasan kuota berlebihan",
    maxSites: 20,
    maxPublishedSites: 20,
    customDomainAllowed: true,
    leadExportAllowed: true,
    prioritySupport: true,
    maxMediaStorageMb: 2000,
  },
};

/**
 * Ambil konfigurasi paket berdasarkan planId.
 * Jika planId tidak valid, fallback ke paket 'starter'.
 */
export function getPlanConfig(planId?: string | null): PlanConfig {
  if (planId && planId in PLAN_CONFIGS) {
    return PLAN_CONFIGS[planId as PlanId];
  }
  return PLAN_CONFIGS.starter;
}

/**
 * Ambil paket aktif user dari database.
 * Jika user tidak memiliki langganan berbayar ber-status 'active' yang belum kedaluwarsa,
 * maka dikembalikan paket 'starter'.
 */
export async function getUserActivePlan(userId: string): Promise<PlanConfig> {
  const sub = await prisma.subscription.findFirst({
    where: {
      userId,
      status: "active",
      OR: [
        { currentPeriodEnd: null },
        { currentPeriodEnd: { gte: new Date() } },
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  if (!sub) {
    return PLAN_CONFIGS.starter;
  }

  return getPlanConfig(sub.plan);
}

/**
 * Periksa apakah user berhak membuat situs baru berdasarkan kuota `maxSites`.
 */
export async function checkSiteQuota(userId: string): Promise<{
  allowed: boolean;
  currentCount: number;
  limit: number;
  plan: PlanConfig;
}> {
  const plan = await getUserActivePlan(userId);

  const currentCount = await prisma.site.count({
    where: {
      userId,
      status: { notIn: ["archived"] },
    },
  });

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
export async function checkPublishQuota(userId: string, targetSiteId?: string): Promise<{
  allowed: boolean;
  currentPublishedCount: number;
  limit: number;
  plan: PlanConfig;
}> {
  const plan = await getUserActivePlan(userId);

  if (targetSiteId) {
    const existing = await prisma.site.findUnique({
      where: { id: targetSiteId },
      select: { status: true },
    });
    if (existing?.status === "published") {
      const count = await prisma.site.count({
        where: { userId, status: "published" },
      });
      return { allowed: true, currentPublishedCount: count, limit: plan.maxPublishedSites, plan };
    }
  }

  const currentPublishedCount = await prisma.site.count({
    where: {
      userId,
      status: "published",
    },
  });

  return {
    allowed: currentPublishedCount < plan.maxPublishedSites,
    currentPublishedCount,
    limit: plan.maxPublishedSites,
    plan,
  };
}
