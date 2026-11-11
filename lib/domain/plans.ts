import { prisma } from "@/lib/prisma";

export type PlanId = "free" | "starter" | "growth" | "pro";

export interface PlanConfig {
  id: PlanId;
  name: string;
  price: number; // Dalam IDR (0, 99000, 249000, 799000)
  interval: "forever" | "3_months" | "year";
  intervalLabel: string;
  description: string;
  maxSites: number; // Batas total situs yang boleh dibuat/disimpan oleh user
  maxPublishedSites: number; // Batas total situs yang boleh status 'published' (online)
  customDomainAllowed: boolean;
  leadExportAllowed: boolean;
  analyticsAllowed: boolean;
  prioritySupport: boolean;
  maxMediaStorageMb: number;
  noBranding: boolean; // true = tidak ada watermark "Made with InstanPage"
  supportsTrial?: boolean;
  isFree?: boolean;
}

export const PLAN_CONFIGS: Record<PlanId, PlanConfig> = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    interval: "forever",
    intervalLabel: "selamanya",
    description: "Coba buat landing page gratis, cocok untuk yang baru mulai.",
    maxSites: 1,
    maxPublishedSites: 1,
    customDomainAllowed: false,
    leadExportAllowed: false,
    analyticsAllowed: false,
    prioritySupport: false,
    maxMediaStorageMb: 25,
    noBranding: false,
    supportsTrial: false,
    isFree: true,
  },
  starter: {
    id: "starter",
    name: "Starter",
    price: 99000,
    interval: "3_months",
    intervalLabel: "3 bulan",
    description: "Cocok untuk UKM dan individu yang sudah serius ingin hadir online.",
    maxSites: 1,
    maxPublishedSites: 1,
    customDomainAllowed: false,
    leadExportAllowed: true,
    analyticsAllowed: false,
    prioritySupport: false,
    maxMediaStorageMb: 100,
    noBranding: true,
    supportsTrial: false,
    isFree: false,
  },
  growth: {
    id: "growth",
    name: "Growth",
    price: 249000,
    interval: "3_months",
    intervalLabel: "3 bulan",
    description: "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page.",
    maxSites: 5,
    maxPublishedSites: 5,
    customDomainAllowed: true,
    leadExportAllowed: true,
    analyticsAllowed: true,
    prioritySupport: false,
    maxMediaStorageMb: 500,
    noBranding: true,
    supportsTrial: false,
    isFree: false,
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 799000,
    interval: "year",
    intervalLabel: "tahun",
    description: "Untuk agensi & bisnis profesional dengan kuota besar dan priority support.",
    maxSites: 20,
    maxPublishedSites: 20,
    customDomainAllowed: true,
    leadExportAllowed: true,
    analyticsAllowed: true,
    prioritySupport: true,
    maxMediaStorageMb: 2000,
    noBranding: true,
    supportsTrial: true, // Mendukung Free Trial 14 hari
    isFree: false,
  },
};

/**
 * Konfigurasi durasi Free Trial.
 * Dapat dikonfigurasi melalui environment variable `TRIAL_DURATION_DAYS` (default 14 hari).
 * Jangan hardcode di banyak tempat.
 */
export const DEFAULT_TRIAL_DURATION_DAYS = 14;

export function getTrialDurationDays(): number {
  if (typeof process !== "undefined" && process.env?.TRIAL_DURATION_DAYS) {
    const parsed = parseInt(process.env.TRIAL_DURATION_DAYS, 10);
    if (!isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return DEFAULT_TRIAL_DURATION_DAYS;
}

/**
 * Hitung tanggal berakhirnya Free Trial berdasarkan tanggal mulai dan durasi trial.
 */
export function calculateTrialPeriodEnd(startDate: Date = new Date(), days?: number): Date {
  const durationDays = days ?? getTrialDurationDays();
  const baseTime = startDate.getTime();
  return new Date(baseTime + durationDays * 24 * 60 * 60 * 1000);
}

/**
 * Normalisasi ID paket (case-insensitive & pemetaan alias).
 * - "free" -> "free"
 * - "starter" -> "starter"
 * - "growth" -> "growth"
 * - "pro" / "business" -> "pro"
 * - fallback -> "starter"
 */
export function normalizePlanId(planId?: string | null): PlanId {
  if (!planId) return "starter";
  const clean = planId.trim().toLowerCase();
  if (!clean) return "free";
  if (clean === "free" || clean.includes("free") || clean.includes("gratis")) return "free";
  if (clean === "growth") return "growth";
  if (clean === "pro") return "pro";
  if (clean === "starter") return "starter";
  if (clean === "business" || clean.includes("business")) return "pro";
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
 * Menentukan apakah watermark / mark "Made with InstanPage" wajib ditampilkan.
 * Mark wajib tampil untuk paket Free (noBranding: false) atau saat tidak ada
 * langganan aktif berbayar, dan hanya dapat dihilangkan dengan paket berbayar.
 */
export function shouldShowBrandingMark(
  plan?: Pick<PlanConfig, "noBranding"> | null
): boolean {
  return !plan?.noBranding;
}

/**
 * Hitung tanggal kedaluwarsa langganan berbayar.
 * - starter / growth: 3 bulan (+90 hari)
 * - pro: 1 tahun (+365 hari)
 * - free: null (berlaku selamanya)
 */
export function calculateSubscriptionPeriodEnd(paidDate: Date = new Date(), planId?: string | null): Date | null {
  const plan = getPlanConfig(planId);
  if (plan.id === "free") {
    return null;
  }
  const baseTime = paidDate.getTime();
  if (plan.interval === "year") {
    return new Date(baseTime + 365 * 24 * 60 * 60 * 1000);
  }
  // 3 bulan = 90 hari
  return new Date(baseTime + 90 * 24 * 60 * 60 * 1000);
}

/**
 * Periksa apakah user berhak menggunakan Free Trial.
 * Business Rule: User hanya boleh menggunakan free trial 1 kali.
 */
export async function canUserUseTrial(userId: string): Promise<boolean> {
  const existingTrialSub = await prisma.subscription.findFirst({
    where: {
      userId,
      OR: [
        { trialStartedAt: { not: null } },
        { status: { in: ["trialing", "TRIALING"] } },
      ],
    },
  });

  return !existingTrialSub;
}

export interface UserActivePlanResult {
  plan: PlanConfig;
  status: "active" | "trialing";
  isTrial: boolean;
  trialEndsAt?: Date | null;
  currentPeriodEnd?: Date | null;
}

/**
 * Ambil paket aktif user dari database (termasuk status ACTIVE dan TRIALING).
 * Jika status TRIALING atau ACTIVE sudah lewat tanggal berakhirnya:
 * - Status di database di-update secara lazy menjadi 'expired'.
 * - Mengembalikan null (user tidak memiliki langganan aktif).
 * Akun user TIDAK dihapus, user tetap bisa login dan masuk dashboard.
 */
export async function getUserActivePlan(userId: string): Promise<PlanConfig | null> {
  const activeDetail = await getUserActiveSubscriptionDetail(userId);
  return activeDetail ? activeDetail.plan : null;
}

/**
 * Ambil detail langganan aktif user lengkap beserta status trial/aktif.
 */
export async function getUserActiveSubscriptionDetail(userId: string): Promise<UserActivePlanResult | null> {
  const sub = await prisma.subscription.findFirst({
    where: {
      userId,
      status: { in: ["active", "trialing", "ACTIVE", "TRIALING"] },
    },
    orderBy: [
      { updatedAt: "desc" },
      { createdAt: "desc" },
    ],
  });

  if (!sub) {
    return null;
  }

  const statusNormalized = sub.status.toLowerCase();
  const now = new Date();

  const resolvedPlan =
    sub.plan && sub.plan.trim() ? getPlanConfig(sub.plan) : PLAN_CONFIGS.free;

  // 1. Kasus status TRIALING
  if (statusNormalized === "trialing") {
    if (sub.trialEndsAt && sub.trialEndsAt < now) {
      // Trial sudah expired -> update DB status ke 'expired'
      await prisma.subscription.update({
        where: { id: sub.id },
        data: { status: "expired" },
      }).catch((e) => console.warn("[TRIAL_EXPIRATION_UPDATE_ERROR]", e));

      return null;
    }

    return {
      plan: resolvedPlan,
      status: "trialing",
      isTrial: true,
      trialEndsAt: sub.trialEndsAt,
      currentPeriodEnd: sub.currentPeriodEnd,
    };
  }

  // 2. Kasus status ACTIVE
  if (statusNormalized === "active") {
    if (sub.currentPeriodEnd && sub.currentPeriodEnd < now) {
      // Paket berbayar sudah expired -> update DB status ke 'expired'
      await prisma.subscription.update({
        where: { id: sub.id },
        data: { status: "expired" },
      }).catch((e) => console.warn("[ACTIVE_EXPIRATION_UPDATE_ERROR]", e));

      return null;
    }

    return {
      plan: resolvedPlan,
      status: "active",
      isTrial: false,
      trialEndsAt: sub.trialEndsAt,
      currentPeriodEnd: sub.currentPeriodEnd,
    };
  }

  return null;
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

/**
 * Periksa apakah user masih memiliki kuota penyimpanan media (`maxMediaStorageMb`).
 */
export async function checkStorageQuota(
  userId: string,
  incomingBytes: number = 0,
  existingPlan?: PlanConfig | null
): Promise<{
  allowed: boolean;
  usedBytes: number;
  usedMb: number;
  limitMb: number;
  plan: PlanConfig | null;
}> {
  const plan = existingPlan !== undefined ? existingPlan : (await getUserActivePlan(userId));

  if (!plan) {
    return {
      allowed: false,
      usedBytes: 0,
      usedMb: 0,
      limitMb: 0,
      plan: null,
    };
  }

  // Hitung total penggunaan storage saat ini dari tabel Media
  const userSites = await prisma.site.findMany({
    where: { userId },
    select: { id: true },
  });

  const siteIds = userSites.map((s) => s.id);
  const mediaSum = siteIds.length > 0
    ? await prisma.media.aggregate({
        where: { siteId: { in: siteIds } },
        _sum: { size: true },
      })
    : { _sum: { size: 0 } };

  const currentBytes = mediaSum._sum.size || 0;
  const totalBytesAfterUpload = currentBytes + incomingBytes;
  const limitBytes = plan.maxMediaStorageMb * 1024 * 1024;
  const usedMb = Math.round((currentBytes / (1024 * 1024)) * 100) / 100;

  return {
    allowed: totalBytesAfterUpload <= limitBytes,
    usedBytes: currentBytes,
    usedMb,
    limitMb: plan.maxMediaStorageMb,
    plan,
  };
}
