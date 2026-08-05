export interface Site {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
}

export interface Lead {
  id: string;
  siteId: string;
  name?: string | null;
  phone?: string | null;
  message?: string | null;
  status: string;
  createdAt: string;
  site?: {
    title: string;
    slug: string;
  };
}

export interface ActivityLogItem {
  id: string;
  activity: string;
  details?: any;
  createdAt: string;
}

export interface ActivePlan {
  name: string;
  maxSites: number;
  maxPublishedSites: number;
}

export type DashboardView =
  | "overview"
  | "pages"
  | "leads"
  | "templates"
  | "billing"
  | "settings"
  | "logs";
