export type PlanId = "starter" | "growth" | "pro";

export type ModalStep = "REGISTER" | "LOGIN" | "CONFIRMATION" | "SUCCESS_EDIT" | null;

export interface PricingPlan {
  id: PlanId;
  name: string;
  priceIdr: number;
  priceUsd: number;
  interval: string;
  intervalUsd: string;
  description: string;
  badge?: string;
  featured?: boolean;
  benefits: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceIdr: 99000,
    priceUsd: 6,
    interval: "per 3 bulan",
    intervalUsd: "per 3 months",
    description: "Cocok untuk mencoba dan membangun landing page pertama Anda",
    benefits: [
      "1 Landing Page Aktif",
      "Pilihan Template Terarah",
      "Lead Capture & Integrasi WhatsApp",
      "Subdomain instan.page/nama-bisnis",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    priceIdr: 249000,
    priceUsd: 15,
    interval: "per 3 bulan",
    intervalUsd: "per 3 months",
    description: "Paling populer untuk bisnis & UMKM yang butuh fleksibilitas",
    badge: "Paling Populer",
    featured: true,
    benefits: [
      "5 Landing Page Aktif",
      "Custom Domain (Domain Sendiri)",
      "Analitik & Insight Pengunjung",
      "Hapus Branding InstanPage",
      "Ekspor Data Lead (CSV)",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    priceIdr: 799000,
    priceUsd: 49,
    interval: "per tahun",
    intervalUsd: "per year",
    description: "Solusi lengkap untuk brand berkembang, agency, & profesional",
    benefits: [
      "20 Landing Page Aktif",
      "Semua Fitur Growth",
      "Prioritas Support 24/7",
      "Penyimpanan Media Hingga 2 GB",
      "Akses Template Eksklusif",
    ],
  },
];

export interface PendingWizardDraft {
  title: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  themeOverrides?: any;
}

export interface CreatedSiteData {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
}

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          onSuccess?: (result: any) => void;
          onPending?: (result: any) => void;
          onError?: (result: any) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}
