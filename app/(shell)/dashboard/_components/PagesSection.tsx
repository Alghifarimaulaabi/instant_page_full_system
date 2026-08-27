"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Clock,
  Pencil,
  Trash2,
  Copy,
  Archive,
  ExternalLink,
  Settings,
  Square,
  Rocket,
  AlertTriangle,
  Eye,
  Users,
  TrendingUp,
  Lock,
  Sparkles,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import { Site, ActivePlan, DashboardView } from "../_types";

interface PagesSectionProps {
  sites: Site[];
  loading: boolean;
  activePlan?: ActivePlan;
  onCreateClick: () => void;
  onPublish: (site: Site) => void;
  onUnpublish: (site: Site) => void;
  onDelete: (site: Site) => void;
  onDuplicate: (site: Site) => void;
  onSettings: (site: Site) => void;
  onArchive: (site: Site) => void;
  onViewChange?: (view: DashboardView) => void;
}

export default function PagesSection({
  sites,
  loading,
  activePlan,
  onCreateClick,
  onPublish,
  onUnpublish,
  onDelete,
  onDuplicate,
  onSettings,
  onArchive,
  onViewChange,
}: PagesSectionProps) {
  const t = useTranslations("Dashboard.pages");
  const locale = useLocale();
  const [pageFilter, setPageFilter] = useState("all");
  const [pageSearch, setPageSearch] = useState("");
  const [pageSort, setPageSort] = useState("updated");

  const publishedCount = sites.filter((s) => s.status === "published").length;
  const draftCount = sites.filter((s) => s.status === "draft").length;

  const filteredSites = sites
    .filter((site) => {
      if (pageFilter === "published" && site.status !== "published") return false;
      if (pageFilter === "draft" && site.status !== "draft") return false;
      if (pageFilter === "archived" && site.status !== "archived") return false;
      if (
        pageSearch &&
        !site.title.toLowerCase().includes(pageSearch.toLowerCase()) &&
        !site.slug.toLowerCase().includes(pageSearch.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (pageSort === "title") return a.title.localeCompare(b.title);
      if (pageSort === "created")
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)]">{t("title")}</h1>
          <p className="text-xs text-[var(--muted)] mt-0.5">
            {t("subtitle")}
          </p>
        </div>
        <button
          onClick={onCreateClick}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t("createNew")}</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: "all", label: t("filterAll") },
            { id: "published", label: `Live (${publishedCount})` },
            { id: "draft", label: `Draft (${draftCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPageFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                pageFilter === tab.id
                  ? "bg-emerald-600 text-white border border-emerald-600 shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <div className="relative flex-1 md:w-60">
            <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={pageSearch}
              onChange={(e) => setPageSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 transition"
            />
          </div>
          <select
            value={pageSort}
            onChange={(e) => setPageSort(e.target.value)}
            className="px-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden cursor-pointer"
          >
            <option value="updated">{t("sortUpdated")}</option>
            <option value="created">{t("sortCreated")}</option>
            <option value="title">{t("sortTitle")}</option>
          </select>
        </div>
      </div>

      {/* Sites Grid */}
      {loading ? (
        <LoadingState label={t("loading")} />
      ) : filteredSites.length === 0 ? (
        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDesc")}
          action={
            <button
              onClick={onCreateClick}
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
            >
              {t("createNew")}
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSites.map((site) => (
            <div
              key={site.id}
              className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs hover:shadow-md transition group flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[var(--ink)] group-hover:text-emerald-600 transition truncate">
                    {site.title}
                  </h3>
                  <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                </div>

                <p
                  className="text-xs font-mono text-[var(--muted)] bg-[var(--surface-soft)] px-2.5 py-1.5 rounded-lg border border-[var(--line)] break-all select-all hover:text-[var(--ink)] transition"
                  title={site.customDomain?.domain ? `https://${site.customDomain.domain}` : `https://instan.page/${site.slug}`}
                >
                  {site.customDomain?.domain ? site.customDomain.domain : `instan.page/${site.slug}`}
                </p>

                {/* Visitor & View Stats / Locked Plan Gating */}
                {!activePlan?.analyticsAllowed ? (
                  <div className="p-2.5 rounded-xl bg-purple-500/5 border border-purple-500/15 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                        <Lock className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] font-extrabold text-[var(--ink)] truncate">{t("insightTitle")}</span>
                        <span className="text-[10px] text-[var(--muted)] truncate">{t("insightUpgadeHint")}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onViewChange ? onViewChange("billing") : (window.location.href = "/dashboard/billing")}
                      className="px-2.5 py-1 text-[10px] font-bold text-purple-700 dark:text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 rounded-lg transition shrink-0 cursor-pointer flex items-center gap-1"
                      title={t("insightUpgadeHint")}
                    >
                      <Sparkles className="w-3 h-3 text-purple-500" />
                      <span>{t("upgrade")}</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {/* Unique Visitors */}
                      <div className="flex items-center gap-1.5" title={t("visitors")}>
                        <Users className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[10px] font-medium text-[var(--muted)] leading-tight">{t("visitors")}</span>
                          <span className="text-xs font-black text-[var(--ink)]">
                            {site.analytics ? site.analytics.visitors.toLocaleString(locale === "id" ? "id-ID" : "en-US") : 0}
                          </span>
                        </div>
                      </div>

                      <div className="w-px h-6 bg-[var(--line)]" />

                      {/* Page Views */}
                      <div className="flex items-center gap-1.5" title={t("views")}>
                        <Eye className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[10px] font-medium text-[var(--muted)] leading-tight">{t("views")}</span>
                          <span className="text-xs font-black text-[var(--ink)]">
                            {site.analytics ? site.analytics.views.toLocaleString(locale === "id" ? "id-ID" : "en-US") : 0}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Today Activity Badge & Detail Button */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {site.analytics && (site.analytics.todayViews ?? 0) > 0 ? (
                        <div
                          className="hidden sm:flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-900 dark:text-emerald-300 text-[10px] font-extrabold shrink-0"
                          title={t("todayViews")}
                        >
                          <TrendingUp className="w-3 h-3" />
                          <span>+{site.analytics.todayViews}</span>
                        </div>
                      ) : null}
                      
                      <Link
                        href={`/dashboard/sites/${site.id}/insights`}
                        className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white border border-emerald-500/20 hover:border-emerald-600 rounded-lg transition flex items-center gap-1 cursor-pointer shadow-2xs group/btn"
                        title="Lihat Detail Insight Performa"
                      >
                        <TrendingUp className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                        <span>{t("detail")}</span>
                      </Link>
                    </div>
                  </div>
                )}

                {/* SEO Warning Badge */}
                {(!site.seoTitle || !site.seoDescription) && (
                  <button
                    onClick={() => onSettings(site)}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-semibold hover:bg-amber-100 dark:hover:bg-amber-500/20 transition cursor-pointer"
                    title={t("seoWarningHint")}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                    <span>{t("seoWarning")}</span>
                  </button>
                )}

                <div className="text-[11px] text-[var(--muted)] flex items-center gap-1 pt-1">
                  <Clock className="w-3 h-3" />
                  <span>{t("updatedAt", { date: new Date(site.updatedAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US") })}</span>
                </div>
              </div>

              {/* Card Actions Footer */}
              <div className="p-3 border-t border-[var(--line)] bg-[var(--surface-soft)]/50 grid grid-cols-2 gap-2">
                <Link
                  href={`/editor/${site.id}`}
                  className="px-3 py-2 border border-[var(--line)] bg-[var(--surface)] hover:bg-emerald-600 hover:border-emerald-600 text-[var(--ink)] hover:text-white text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1.5"
                >
                  <Pencil className="w-3.5 h-3.5" /> {t("editPage")}
                </Link>

                {site.status === "published" ? (
                  <button
                    onClick={() => onUnpublish(site)}
                    className="px-3 py-2 border border-amber-500/30 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" /> {t("unpublish")}
                  </button>
                ) : (
                  <button
                    onClick={() => onPublish(site)}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Rocket className="w-3.5 h-3.5" /> {t("publish")}
                  </button>
                )}

                {/* Additional Options */}
                <div className="col-span-2 flex items-center justify-between pt-2 border-t border-[var(--line)]/50 text-[11px]">
                  <button
                    onClick={() => onSettings(site)}
                    className="text-[var(--muted)] hover:text-[var(--ink)] hover:opacity-75 hover:underline font-semibold flex items-center gap-1 transition"
                  >
                    <Settings className="w-3 h-3" /> SEO
                  </button>

                  <button
                    onClick={() => onDuplicate(site)}
                    className="text-[var(--muted)] hover:text-[var(--ink)] hover:opacity-75 hover:underline font-semibold flex items-center gap-1 transition"
                  >
                    <Copy className="w-3 h-3" /> {t("duplicate")}
                  </button>

                  <button
                    onClick={() => onDelete(site)}
                    className="text-rose-600 dark:text-rose-400 hover:opacity-75 hover:underline font-semibold flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3 h-3" /> {t("delete")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
