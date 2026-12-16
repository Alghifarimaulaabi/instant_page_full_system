"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Users,
  CreditCard,
  Rocket,
  Plus,
  Pencil,
  ExternalLink,
  Eye,
  Lock,
  BarChart2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import type { Session } from "next-auth";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import LeadsAnalyticsChart from "./LeadsAnalyticsChart";
import { Site, Lead, ActivePlan, DashboardView } from "../_types";

interface OverviewSectionProps {
  session: Session | null;
  sites: Site[];
  leads: Lead[];
  loading: boolean;
  activePlan: ActivePlan;
  pendingDraftTitle?: string | null;
  onCreateClick: () => void;
  onViewChange: (view: DashboardView) => void;
}

export default function OverviewSection({
  session,
  sites,
  leads,
  loading,
  activePlan,
  pendingDraftTitle = null,
  onCreateClick,
  onViewChange,
}: OverviewSectionProps) {
  const t = useTranslations("Dashboard.overview");
  const locale = useLocale();
  const publishedCount = sites.filter((s) => s.status === "published").length;

  const displayPlanName =
    activePlan.isTrial
      ? `${activePlan.name} (Trial)`
      : !activePlan.name || activePlan.name === "Belum Berlangganan" || !activePlan.id
      ? locale === "en"
        ? "No Active Plan"
        : "Belum Berlangganan"
      : activePlan.name;

  const hasNoPlan = !activePlan.id || activePlan.name === "Belum Berlangganan";

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 block mb-1">
            {t("eyebrow")}
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[var(--ink)]">
            {t("greeting", { name: session?.user?.name || t("creator") })}
          </h1>
          <p className="text-xs md:text-sm text-[var(--muted)] mt-1">
            {t("subtitle")}
          </p>
        </div>
        <button
          onClick={onCreateClick}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t("createButton")}</span>
        </button>
      </div>

      {/* ── EMPTY STATE BANNER FOR USER WITHOUT ACTIVE PLAN ── */}
      {hasNoPlan && (
        <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-black text-sm">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t("noPlanBannerTitle")}</span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {pendingDraftTitle
                ? locale === "en"
                  ? `Your landing page draft "${pendingDraftTitle}" from the wizard is ready! Choose a plan (Free, 14-day Free Trial, or Paid) to save it to your dashboard and open the Page Editor.`
                  : `Draft landing page "${pendingDraftTitle}" dari wizard sudah siap! Pilih paket (Free, Free Trial 14 hari, atau Berbayar) untuk menyimpannya ke dashboard dan membukanya di Editor Page.`
                : locale === "en"
                ? "Choose a subscription plan or activate a 14-day Free Trial to start creating and publishing landing pages."
                : "Pilih paket langganan atau aktifkan Free Trial 14 hari untuk mulai membuat dan mempublikasikan landing page Anda."}
            </p>
          </div>
          <Link
            href="/choose-plan"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t("choosePlanBtn")}</span>
          </Link>
        </div>
      )}

      {/* ── TRIAL ACTIVE BANNER ── */}
      {activePlan.isTrial && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-in fade-in">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {locale === "en"
                ? `Free Trial Active (${activePlan.name} Plan)`
                : `Free Trial Aktif (Paket ${activePlan.name})`}
              {activePlan.trialEndsAt && (
                <span className="font-normal text-[var(--muted)] ml-1">
                  · {locale === "en" ? "Ends on" : "Berakhir pada"}{" "}
                  {new Date(activePlan.trialEndsAt).toLocaleDateString(locale === "en" ? "en-US" : "id-ID")}
                </span>
              )}
            </span>
          </div>
          <Link
            href="/choose-plan"
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shrink-0 text-center"
          >
            {locale === "en" ? "Upgrade Plan" : "Upgrade Paket"}
          </Link>
        </div>
      )}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-2xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">{t("totalPages")}</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{sites.length}</strong>
            <span className="text-[11px] text-[var(--muted)] font-medium">{t("totalPagesSub", { max: activePlan.maxSites })}</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-2xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">{t("publishedPages")}</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <Rocket className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{publishedCount}</strong>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
              {publishedCount > 0 ? t("sitesLive") : t("noLiveSites")}
            </span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-2xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">{t("totalLeads")}</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{leads.length}</strong>
            <span className="text-[11px] text-[var(--muted)] font-medium">{t("totalLeadsSub")}</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-2xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">{t("activePlan")}</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{displayPlanName}</strong>
            {hasNoPlan ? (
              <Link
                href="/choose-plan"
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer mt-0.5"
              >
                {t("choosePlanBtn")} &rarr;
              </Link>
            ) : (
              <button
                onClick={() => onViewChange("billing")}
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer mt-0.5"
              >
                {t("manageQuota")}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <LeadsAnalyticsChart />

      {/* Main Overview Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Sites Panel */}
        <div className="lg:col-span-2 p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-500" />
              {t("recentPages")}
            </h3>
            <button
              onClick={() => onViewChange("pages")}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              {t("viewAllPages")} ({sites.length})
            </button>
          </div>

          {loading ? (
            <LoadingState label={locale === "en" ? "Loading sites..." : "Memuat situs..."} minHeight="min-h-[160px]" />
          ) : sites.length === 0 ? (
            <EmptyState
              title={t("noRecentPages")}
              description={t("noRecentPagesDesc")}
              action={
                <button
                  onClick={onCreateClick}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition cursor-pointer"
                >
                  {t("createButton")}
                </button>
              }
            />
          ) : (
            <div className="space-y-3">
              {sites.slice(0, 4).map((site) => (
                <div
                  key={site.id}
                  className="p-3.5 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)]/60 hover:bg-[var(--surface-soft)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xs font-extrabold text-[var(--ink)] truncate">{site.title}</h4>
                      <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                    </div>
                    <p
                      className="text-[11px] font-mono text-[var(--muted)] break-all select-all"
                      title={site.customDomain?.domain ? `https://${site.customDomain.domain}` : `https://instan.page/${site.slug}`}
                    >
                      {site.customDomain?.domain ? `https://${site.customDomain.domain}` : `https://instan.page/${site.slug}`}
                    </p>
                    {activePlan?.analyticsAllowed ? (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-[11px] text-[var(--muted)]">
                        <span className="flex items-center gap-1 shrink-0" title={t("visitors")}>
                          <Users className="w-3 h-3 text-purple-500" />
                          <strong className="text-[var(--ink)] font-bold">{site.analytics?.visitors ?? 0}</strong> {t("visitors")}
                        </span>
                        <span className="hidden sm:inline text-[var(--line)]">•</span>
                        <span className="flex items-center gap-1 shrink-0" title={t("views")}>
                          <Eye className="w-3 h-3 text-sky-500" />
                          <strong className="text-[var(--ink)] font-bold">{site.analytics?.views ?? 0}</strong> {t("views")}
                        </span>
                        {(site.analytics?.todayViews ?? 0) > 0 && (
                          <>
                            <span className="hidden sm:inline text-[var(--line)]">•</span>
                            <span className="text-emerald-700 dark:text-emerald-300 font-bold shrink-0">
                              +{site.analytics?.todayViews}
                            </span>
                          </>
                        )}
                        <span className="hidden sm:inline text-[var(--line)]">•</span>
                        <Link
                          href={`/dashboard/sites/${site.id}/insights`}
                          className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold inline-flex items-center gap-0.5"
                          title={locale === "en" ? "View Performance Insights" : "Lihat Detail Insight Performa"}
                        >
                          <BarChart2 className="w-3 h-3" />
                          <span>{t("detail")}</span>
                        </Link>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-[var(--muted)]">
                        <Lock className="w-3 h-3 text-purple-500 shrink-0" />
                        <span>{t("insightLocked", { plan: displayPlanName })}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/editor/${site.id}`}
                      className="px-3 py-1.5 border border-[var(--line)] bg-[var(--surface)] hover:bg-emerald-600 hover:border-emerald-600 text-[var(--ink)] hover:text-white text-xs font-bold rounded-lg transition flex items-center gap-1"
                    >
                      <Pencil className="w-3 h-3" /> {t("edit")}
                    </Link>
                    {site.status === "published" && (
                      <a
                        href={`https://instan.page/${site.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg border border-[var(--line)] text-[var(--ink)] hover:text-emerald-500 bg-[var(--surface-soft)] hover:bg-[var(--surface)] transition flex items-center justify-center"
                        title={t("visit")}
                        aria-label={locale === "en" ? `Visit site ${site.title}` : `Kunjungi situs ${site.title}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Leads Panel */}
        <div className="p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-500" />
              {t("recentLeads")}
            </h3>
            <button
              onClick={() => onViewChange("leads")}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              {t("viewAllLeads")}
            </button>
          </div>

          {leads.length === 0 ? (
            <EmptyState
              title={t("noRecentLeads")}
              description={t("noRecentLeadsDesc")}
            />
          ) : (
            <div className="space-y-3">
              {leads.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  className="p-3 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-1"
                >
                  <div className="flex justify-between items-center text-xs">
                    <strong className="text-[var(--ink)] font-bold truncate">
                      {lead.name || (locale === "en" ? "Anonymous" : "Anonim")}
                    </strong>
                    <span className="text-[10px] text-[var(--muted)]">
                      {new Date(lead.createdAt).toLocaleDateString(locale === "en" ? "en-US" : "id-ID")}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--muted)] truncate">
                    {lead.message || lead.phone || "-"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
