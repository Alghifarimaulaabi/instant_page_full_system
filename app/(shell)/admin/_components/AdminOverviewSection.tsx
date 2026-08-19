"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  Users,
  Globe,
  CheckCircle2,
  AlertOctagon,
  FileText,
  Activity,
  RefreshCw,
  Check,
  Shield,
  ArrowRight,
} from "lucide-react";
import LoadingState from "@/components/ui/LoadingState";
import { useAdminOverview } from "../_hooks/useAdminOverview";
import { AdminView } from "../_types";

interface AdminOverviewSectionProps {
  onNavigateTab: (view: AdminView) => void;
  purgeSlug: string;
  setPurgeSlug: (slug: string) => void;
  purgeStatus: string | null;
  handleCachePurge: (e: React.FormEvent) => void;
}

export default function AdminOverviewSection({
  onNavigateTab,
  purgeSlug,
  setPurgeSlug,
  purgeStatus,
  handleCachePurge,
}: AdminOverviewSectionProps) {
  const t = useTranslations("Admin");
  const locale = useLocale();
  const { stats, recentLogs, loading, error, refreshOverview } = useAdminOverview();

  if (loading) {
    return <LoadingState label={t("overviewLoading")} minHeight="min-h-[400px]" />;
  }

  if (error) {
    return (
      <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold flex items-center justify-between">
        <span>{error}</span>
        <button
          onClick={refreshOverview}
          className="px-3 py-1 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition cursor-pointer"
        >
          {t("tryAgain")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-full border border-amber-500/20 inline-flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            {t("overviewBadge")}
          </span>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight mt-2">
            {t("overviewTitle")}
          </h1>
        </div>

        <button
          onClick={refreshOverview}
          className="px-3.5 py-2 border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t("refreshData")}</span>
        </button>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Users */}
        <div
          onClick={() => onNavigateTab("users")}
          className="p-5 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xs hover:border-emerald-500/50 transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--muted)] uppercase tracking-wider">{t("totalUsers")}</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[var(--ink)] mt-3 tracking-tight">{stats?.totalUsers || 0}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--line)] text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
            <span>{t("manageUsers")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 2: Total Sites */}
        <div
          onClick={() => onNavigateTab("website")}
          className="p-5 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xs hover:border-emerald-500/50 transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--muted)] uppercase tracking-wider">{t("totalWebsites")}</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[var(--ink)] mt-3 tracking-tight">{stats?.totalSites || 0}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--line)] text-[11px] text-blue-600 dark:text-blue-400 font-bold">
            <span>{stats?.publishedSites || 0} {t("published")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 3: Suspended Sites */}
        <div
          onClick={() => onNavigateTab("website")}
          className="p-5 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xs hover:border-rose-500/50 transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--muted)] uppercase tracking-wider">{t("suspendedSites")}</span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:scale-110 transition">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-rose-600 dark:text-rose-400 mt-3 tracking-tight">{stats?.suspendedSites || 0}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--line)] text-[11px] text-rose-600 dark:text-rose-400 font-bold">
            <span>{t("siteModeration")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 4: Subscriptions */}
        <div
          onClick={() => onNavigateTab("settings")}
          className="p-5 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xs hover:border-amber-500/50 transition cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--muted)] uppercase tracking-wider">{t("activeSubscriptions")}</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[var(--ink)] mt-3 tracking-tight">{stats?.totalSubscriptions || 0}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--line)] text-[11px] text-amber-600 dark:text-amber-400 font-bold">
            <span>{t("systemHealth")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>

      {/* Quick Cache Purge Widget */}
      <section className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl space-y-4 shadow-xs">
        <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-emerald-500" />
          {t("cachePurgeTitle")}
        </h2>
        <p className="text-xs text-[var(--muted)]">
          {t("cachePurgeDescription")}
        </p>

        {purgeStatus && (
          <div className="text-xs font-bold p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center gap-2 animate-in fade-in duration-150">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{purgeStatus}</span>
          </div>
        )}

        <form onSubmit={handleCachePurge} className="flex gap-3 max-w-xl">
          <input
            type="text"
            placeholder={t("cacheSlugPlaceholder")}
            value={purgeSlug}
            onChange={(e) => setPurgeSlug(e.target.value)}
            className="flex-1 px-3.5 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 transition"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t("purgeNow")}</span>
          </button>
        </form>
      </section>

      {/* Recent Activity Log Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            {t("recentActivity")}
          </h2>
          <span className="text-xs text-[var(--muted)] font-medium">{t("realtimeLog")}</span>
        </div>

        {recentLogs.length === 0 ? (
          <div className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl text-center text-xs text-[var(--muted)]">
            {t("noActivity")}
          </div>
        ) : (
          <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs divide-y divide-[var(--line)] overflow-hidden">
            {recentLogs.map((log) => (
              <div key={log.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[var(--surface-soft)]/50 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[var(--ink)]">{log.activity}</p>
                    <p className="text-[11px] text-[var(--muted)]">
                      {t("by")} {log.user?.name || log.user?.email || "System"}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] text-[var(--muted)] shrink-0">
                  {new Date(log.createdAt).toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
