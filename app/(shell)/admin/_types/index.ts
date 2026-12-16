export type AdminView = "dashboard" | "users" | "website" | "settings";

export interface AdminUser {
  id: string;
  name: string | null;
  email: string;
  role: "user" | "superadmin" | string;
  phone?: string | null;
  createdAt: string;
  emailVerified?: string | null;
  sitesCount: number;
  subscription: {
    plan: string;
    status: string;
  };
}

export interface AdminSite {
  id: string;
  slug: string;
  title: string;
  status: "draft" | "published" | "suspended" | "offline_downgraded" | string;
  suspendedReason?: string | null;
  suspendedAt?: string | null;
  businessTypeId: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
    name?: string | null;
  };
}

export interface AdminStats {
  totalUsers: number;
  totalSites: number;
  publishedSites: number;
  suspendedSites: number;
  draftSites: number;
  totalSubscriptions: number;
  recentLogsCount: number;
}

export interface AdminLog {
  id: string;
  userId: string;
  activity: string;
  details?: Record<string, unknown> | string | null;
  createdAt: string;
  user: {
    name?: string | null;
    email: string;
  };
}

export interface SystemHealth {
  database: string;
  storage: string;
  mailer: string;
  paymentGateway: string;
}

export interface AdminSettingsData {
  system: {
    platformName: string;
    version: string;
    environment: string;
    maintenanceMode: boolean;
  };
  health: SystemHealth;
}
