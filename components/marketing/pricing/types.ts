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
  descriptionEn?: string;
  badge?: string;
  badgeEn?: string;
  featured?: boolean;
  benefits: string[];
  benefitsEn?: string[];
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
    descriptionEn: "Perfect for getting started and building your very first landing page.",
    benefits: [
      "1 Landing Page Aktif",
      "Pilihan Template Terarah",
      "Lead Capture & Integrasi WhatsApp",
      "Subdomain instan.page/nama-bisnis",
    ],
    benefitsEn: [
      "1 Active Landing Page",
      "Guided Template Selection",
      "Lead Capture & WhatsApp Integration",
      "Subdomain instan.page/your-business",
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
    descriptionEn: "Most popular for SMBs and entrepreneurs who need full flexibility.",
    badge: "Paling Populer",
    badgeEn: "Most Popular",
    featured: true,
    benefits: [
      "5 Landing Page Aktif",
      "Custom Domain (Domain Sendiri)",
      "Analitik & Insight Pengunjung",
      "Hapus Branding InstanPage",
      "Ekspor Data Lead (CSV)",
    ],
    benefitsEn: [
      "5 Active Landing Pages",
      "Custom Domain (Your Own Domain)",
      "Visitor Analytics & Insights",
      "Remove InstanPage Branding",
      "Export Lead Data (CSV)",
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
    descriptionEn: "The complete solution for growing brands, agencies & professionals.",
    benefits: [
      "20 Landing Page Aktif",
      "Semua Fitur Growth",
      "Prioritas Support 24/7",
      "Penyimpanan Media Hingga 2 GB",
      "Akses Template Eksklusif",
    ],
    benefitsEn: [
      "20 Active Landing Pages",
      "All Growth Features Included",
      "Priority 24/7 Support",
      "Up to 2 GB Media Storage",
      "Exclusive Template Access",
    ],
  },
];


export interface PendingWizardDraft {
  title: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  themeOverrides?: Record<string, unknown>;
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
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}
