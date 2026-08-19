"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { AlertOctagon, ArrowLeft } from "lucide-react";
import AdminDashboardShell, { AdminViewType } from "@/components/Layouts/AdminDashboardShell";
import LoadingState from "@/components/ui/LoadingState";
import Toast from "@/components/ui/Toast";

import AdminOverviewSection from "./_components/AdminOverviewSection";
import UsersManagementSection from "./_components/UsersManagementSection";
import WebsitesModerationSection from "./_components/WebsitesModerationSection";
import AdminSettingsSection from "./_components/AdminSettingsSection";
import { useAdminSites } from "./_hooks/useAdminSites";

const validViews: AdminViewType[] = ["dashboard", "users", "website", "settings"];

function AdminDashboardInner() {
  const t = useTranslations("Admin");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  // URL View state management
  const viewFromUrl = searchParams.get("view") as AdminViewType | null;
  const initialView: AdminViewType =
    viewFromUrl && validViews.includes(viewFromUrl) ? viewFromUrl : "dashboard";

  const [activeView, setActiveView] = useState<AdminViewType>(initialView);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Site moderation & Cache Purge hook for global state
  const { purgeSlug, setPurgeSlug, purgeStatus, handleCachePurge } = useAdminSites();

  // Sync state when URL searchParams change
  useEffect(() => {
    const v = searchParams.get("view") as AdminViewType | null;
    if (v && validViews.includes(v)) {
      setActiveView(v);
    } else if (!v) {
      setActiveView("dashboard");
    }
  }, [searchParams]);

  const handleViewChange = (view: AdminViewType) => {
    setActiveView(view);
    if (view === "dashboard") {
      router.replace("/admin", { scroll: false });
    } else {
      router.replace(`/admin?view=${view}`, { scroll: false });
    }
  };

  if (status === "loading") {
    return <LoadingState label={t("overviewLoading")} minHeight="min-h-screen" />;
  }

  // Access Control Guard
  if (session?.user?.role !== "superadmin") {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="p-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 max-w-md text-xs font-bold space-y-2">
          <AlertOctagon className="w-10 h-10 mx-auto text-rose-500" />
          <strong className="block text-base">{t("accessDenied")}</strong>
          <p className="font-normal text-[var(--muted)]">
            {t("accessDeniedDescription")}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("backToDashboard")}</span>
        </Link>
      </div>
    );
  }

  return (
    <AdminDashboardShell activeView={activeView} onViewChange={handleViewChange}>
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {activeView === "dashboard" && (
        <AdminOverviewSection
          onNavigateTab={handleViewChange}
          purgeSlug={purgeSlug}
          setPurgeSlug={setPurgeSlug}
          purgeStatus={purgeStatus}
          handleCachePurge={handleCachePurge}
        />
      )}

      {activeView === "users" && <UsersManagementSection />}

      {activeView === "website" && <WebsitesModerationSection />}

      {activeView === "settings" && (
        <AdminSettingsSection
          purgeSlug={purgeSlug}
          setPurgeSlug={setPurgeSlug}
          purgeStatus={purgeStatus}
          handleCachePurge={handleCachePurge}
        />
      )}
    </AdminDashboardShell>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading Superadmin Panel..." minHeight="min-h-screen" />}>
      <AdminDashboardInner />
    </Suspense>
  );
}
