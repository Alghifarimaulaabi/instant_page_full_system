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
  customDomain?: {
    domain: string;
    status: string;
  } | null;
  analytics?: {
    views: number;
    visitors: number;
    todayViews?: number;
    todayVisitors?: number;
  };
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
  details?: Record<string, unknown> | string | null;
  createdAt: string;
}

export interface ActivePlan {
  id?: string | null;
  name: string;
  maxSites: number;
  maxPublishedSites: number;
  customDomainAllowed?: boolean;
  leadExportAllowed?: boolean;
  analyticsAllowed?: boolean;
  noBranding?: boolean;
  isTrial?: boolean;
  status?: string;
  trialEndsAt?: string | null;
}

export type DashboardView =
  | "overview"
  | "pages"
  | "leads"
  | "templates"
  | "billing"
  | "settings"
  | "logs";
