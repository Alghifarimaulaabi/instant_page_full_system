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
