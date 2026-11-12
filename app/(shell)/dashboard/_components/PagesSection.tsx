"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Share2,
  Square,
  Rocket,
  AlertTriangle,
  Eye,
  Users,
  TrendingUp,
  Lock,
  Sparkles,
  MoreVertical,
  Globe,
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
  onSocialMedia?: (site: Site) => void;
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
  onSocialMedia,
  onArchive,
  onViewChange,
}: PagesSectionProps) {
  const t = useTranslations("Dashboard.pages");
  const locale = useLocale();
  const [pageFilter, setPageFilter] = useState("all");
  const [pageSearch, setPageSearch] = useState("");
  const [pageSort, setPageSort] = useState("updated");
  const [openMenuSiteId, setOpenMenuSiteId] = useState<string | null>(null);

  // Close dropdown menu when clicking outside or pressing Escape
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuSiteId(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuSiteId(null);
      }
    }

    if (openMenuSiteId) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenuSiteId]);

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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">{t("title")}</h1>
          <p className="text-xs text-[var(--muted)] mt-0.5">
            {t("subtitle")}
          </p>
        </div>
        <button
          onClick={onCreateClick}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t("createNew")}</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: "all", label: t("filterAll") },
            { id: "published", label: `Live (${publishedCount})` },
            { id: "draft", label: `Draft (${draftCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPageFilter(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                pageFilter === tab.id
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <div className="relative flex-1 md:w-64">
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
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition cursor-pointer"
            >
              {t("createNew")}
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSites.map((site) => {
            const isMenuOpen = openMenuSiteId === site.id;
            const siteUrl = site.customDomain?.domain
              ? `https://${site.customDomain.domain}`
              : `https://instan.page/${site.slug}`;
            const displayUrl = site.customDomain?.domain || `instan.page/${site.slug}`;

            return (
              <div
                key={site.id}
                className="relative border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                {/* Card Body */}
                <div className="p-5 space-y-3.5">
                  {/* Card Header: Title + Status + 3-Dot Kebab Menu */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Link
                        href={`/editor/${site.id}`}
                        className="text-sm font-extrabold text-[var(--ink)] hover:text-emerald-600 transition truncate"
                        title={site.title}
                      >
                        {site.title}
                      </Link>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>

                      {/* 3-Dot Kebab Actions Menu */}
                      <div className="relative" ref={isMenuOpen ? menuRef : null}>
                        <button
                          type="button"
                          onClick={() => setOpenMenuSiteId(isMenuOpen ? null : site.id)}
                          aria-expanded={isMenuOpen}
                          aria-label={locale === "en" ? `Actions menu for ${site.title}` : `Menu aksi untuk ${site.title}`}
                          className={`p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer ${
                            isMenuOpen ? "bg-[var(--surface-soft)] text-[var(--ink)]" : ""
                          }`}
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu Overlay */}
                        {isMenuOpen && (
                          <div className="absolute right-0 top-8 z-30 w-48 rounded-xl border border-[var(--line)] bg-[var(--surface)] py-1.5 shadow-lg animate-in fade-in zoom-in-95 duration-100">
                            {site.status === "published" && (
                              <a
                                href={siteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenMenuSiteId(null)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition"
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-[var(--muted)]" />
                                <span>{t("viewPublic")}</span>
                              </a>
                            )}

                            <Link
                              href={`/dashboard/sites/${site.id}/leads`}
                              onClick={() => setOpenMenuSiteId(null)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition"
                            >
                              <Users className="w-3.5 h-3.5 text-[var(--muted)]" />
                              <span>{t("viewLeads")}</span>
                            </Link>

                            {onSocialMedia && (
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuSiteId(null);
                                  onSocialMedia(site);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition text-left cursor-pointer"
                              >
                                <Share2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span>{t("socialMedia")}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuSiteId(null);
                                onSettings(site);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition text-left cursor-pointer"
                            >
                              <Settings className="w-3.5 h-3.5 text-[var(--muted)]" />
                              <span>{t("settingsSeo")}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuSiteId(null);
                                onDuplicate(site);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition text-left cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5 text-[var(--muted)]" />
                              <span>{t("duplicate")}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuSiteId(null);
                                onArchive(site);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition text-left cursor-pointer"
                            >
                              <Archive className="w-3.5 h-3.5 text-[var(--muted)]" />
                              <span>{t("archivePage")}</span>
                            </button>

                            <div className="my-1 border-t border-[var(--line)]" />

                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuSiteId(null);
                                onDelete(site);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition text-left cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{t("delete")}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Clean URL / Domain Pill */}
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] text-xs text-[var(--muted)]">
                    <div className="flex items-center gap-1.5 min-w-0 font-mono truncate">
                      <Globe className="w-3 h-3 shrink-0 text-[var(--muted)]" />
                      <span className="truncate select-all">{displayUrl}</span>
                    </div>
                    {site.status === "published" && (
                      <a
                        href={siteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-0.5 text-[var(--muted)] hover:text-emerald-600 transition shrink-0"
                        title={locale === "en" ? "Open site in new tab" : "Buka situs di tab baru"}
                        aria-label={locale === "en" ? `Open ${site.title} in new tab` : `Buka ${site.title} di tab baru`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Visitor & Views Analytics / Locked Gating */}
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

                      {/* Today Activity Badge & Detail Link */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {site.analytics && (site.analytics.todayViews ?? 0) > 0 ? (
                          <div
                            className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-900 dark:text-emerald-300 text-[10px] font-extrabold shrink-0"
                            title={t("todayViews")}
                          >
                            <TrendingUp className="w-3 h-3" />
                            <span>+{site.analytics.todayViews}</span>
                          </div>
                        ) : null}

                        <Link
                          href={`/dashboard/sites/${site.id}/insights`}
                          className="px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white border border-emerald-500/20 hover:border-emerald-600 rounded-lg transition flex items-center gap-1 cursor-pointer shadow-2xs group/btn"
                          title={locale === "en" ? "View Performance Insights" : "Lihat Detail Insight Performa"}
                        >
                          <TrendingUp className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                          <span>{t("detail")}</span>
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Social Media Quick Access Pill */}
                  {onSocialMedia && (() => {
                    const hasSocial = Boolean(site.socialWhatsapp || site.socialInstagram);
                    const parts: string[] = [];
                    if (site.socialWhatsapp) parts.push("WA");
                    if (site.socialInstagram) parts.push(`@${site.socialInstagram.replace(/^@+/, "")}`);
                    return (
                      <button
                        type="button"
                        onClick={() => onSocialMedia(site)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border text-[11px] font-medium transition cursor-pointer ${
                          hasSocial
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/15"
                            : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Share2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              hasSocial ? "text-emerald-600 dark:text-emerald-400" : "text-[var(--muted)]"
                            }`}
                          />
                          <span className="truncate font-semibold">
                            {hasSocial ? t("socialConfigured") : t("socialNotSet")}
                          </span>
                        </span>
                        {hasSocial && (
                          <span className="font-mono text-[10px] font-bold truncate max-w-[140px] opacity-85">
                            {parts.join(" · ")}
                          </span>
                        )}
                      </button>
                    );
                  })()}

                  {/* SEO Alert Badge (only if missing) */}
                  {(!site.seoTitle || !site.seoDescription) && (
                    <button
                      onClick={() => onSettings(site)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-400/40 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-500/25 text-amber-800 dark:text-amber-300 text-[11px] font-medium hover:bg-amber-100 dark:hover:bg-amber-500/20 transition cursor-pointer"
                      title={t("seoWarningHint")}
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                      <span className="truncate">{t("seoWarning")}</span>
                    </button>
                  )}

                  <div className="text-[11px] text-[var(--muted)] flex items-center gap-1.5 pt-0.5">
                    <Clock className="w-3 h-3 text-[var(--muted)]" />
                    <span>{t("updatedAt", { date: new Date(site.updatedAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US") })}</span>
                  </div>
                </div>

                {/* Distilled Card Actions Footer */}
                <div className="p-3 border-t border-[var(--line)] bg-[var(--surface-soft)]/40 flex items-center gap-2">
                  <Link
                    href={`/editor/${site.id}`}
                    className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-2xs transition text-center flex items-center justify-center gap-1.5"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{t("editPage")}</span>
                  </Link>

                  {site.status === "published" ? (
                    <button
                      onClick={() => onUnpublish(site)}
                      className="px-3 py-2 border border-[var(--line)] bg-[var(--surface)] hover:bg-amber-50 dark:hover:bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      title={locale === "en" ? "Change status to draft" : "Ubah status menjadi draft"}
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>{t("unpublish")}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onPublish(site)}
                      className="px-3 py-2 border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      title={locale === "en" ? "Publish site to public" : "Publikasikan situs ke publik"}
                    >
                      <Rocket className="w-3.5 h-3.5" />
                      <span>{t("publish")}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
