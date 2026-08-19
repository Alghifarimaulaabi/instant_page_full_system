"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import {
  Globe,
  Search,
  Filter,
  RefreshCw,
  Check,
  AlertOctagon,
  ExternalLink,
  Shield,
  Loader2,
} from "lucide-react";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import LoadingState from "@/components/ui/LoadingState";
import { useAdminSites } from "../_hooks/useAdminSites";

export default function WebsitesModerationSection() {
  const t = useTranslations("Admin");
  const locale = useLocale();
  const {
    sites,
    totalCount,
    loading,
    error,
    search, setSearch,
    statusFilter, setStatusFilter,
    siteToSuspend, setSiteToSuspend,
    suspendReason, setSuspendReason,
    actionLoading,
    purgeSlug, setPurgeSlug,
    purgeStatus,
    fetchAdminSites,
    handleSuspend,
    handleUnsuspend,
    handleInstantTakedown,
    handleCachePurge,
  } = useAdminSites();

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight flex items-center gap-2">
            <Globe className="w-6 h-6 text-emerald-500" />
            {t("websiteModerationTitle")}
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            {t("websiteModerationDescription")}
          </p>
        </div>

        <button
          onClick={fetchAdminSites}
          className="px-3.5 py-2 border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t("refreshSites")}</span>
        </button>
      </div>

      {/* Cache Purge Section (Fitur Penting yang Wajib Ada) */}
      <section className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl space-y-4 shadow-xs">
        <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-emerald-500" />
          {t("cachePurgeGlobalTitle")}
        </h2>
        <p className="text-xs text-[var(--muted)]">
          {t("cachePurgeGlobalDescription")}
        </p>

        {purgeStatus && (
          <div className="text-xs font-bold p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center gap-2 animate-in fade-in duration-150">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{purgeStatus}</span>
          </div>
        )}

        <form onSubmit={handleCachePurge} className="flex gap-3 max-w-lg">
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

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[var(--surface)] p-4 border border-[var(--line)] rounded-2xl shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t("searchSitesPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[var(--muted)] shrink-0" />
          <span className="text-xs font-bold text-[var(--ink)] shrink-0">{t("statusFilter")}</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] text-xs rounded-xl font-semibold outline-hidden focus:border-emerald-500 transition cursor-pointer"
          >
            <option value="all">{t("allStatuses", { count: totalCount })}</option>
            <option value="published">Published</option>
            <option value="suspended">Suspended</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Global Sites List */}
      <section className="space-y-4">
        {loading ? (
          <LoadingState label={t("sitesLoading")} minHeight="min-h-[300px]" />
        ) : error ? (
          <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold">
            {error}
          </div>
        ) : sites.length === 0 ? (
          <div className="p-8 bg-[var(--surface)] border border-[var(--line)] rounded-2xl text-center text-xs text-[var(--muted)] font-bold">
            {t("noSites")}
          </div>
        ) : (
          <div className="overflow-x-auto border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs">
            <table className="w-full text-left border-collapse text-xs text-[var(--ink)]">
              <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                <tr>
                  <th className="p-4">{t("siteSlug")}</th>
                  <th className="p-4">{t("owner")}</th>
                  <th className="p-4">{t("moderationStatus")}</th>
                  <th className="p-4">{t("lastUpdated")}</th>
                  <th className="p-4 text-right">{t("moderationAction")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {sites.map((site) => (
                  <tr key={site.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                    <td className="p-4">
                      <div className="flex items-start gap-2">
                        <div>
                          <p className="font-extrabold text-[var(--ink)]">{site.title}</p>
                          <a
                            href={`/${site.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            <span>instan.page/{site.slug}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="font-bold text-[var(--ink)]">{site.user.name || t("noName")}</p>
                      <p className="text-[11px] text-[var(--muted)] font-mono">{site.user.email}</p>
                    </td>

                    <td className="p-4">
                      <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                      {site.suspendedReason && (
                        <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-1 font-semibold">
                          {t("reason")} {site.suspendedReason}
                        </p>
                      )}
                    </td>

                    <td className="p-4 text-[11px] text-[var(--muted)]">
                      {new Date(site.updatedAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {site.status === "suspended" ? (
                          <button
                            onClick={() => handleUnsuspend(site.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 transition cursor-pointer"
                          >
                            {t("unsuspend")}
                          </button>
                        ) : (
                          <button
                            onClick={() => setSiteToSuspend(site)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 transition cursor-pointer"
                          >
                            {t("suspend")}
                          </button>
                        )}

                        <button
                          onClick={() => handleInstantTakedown(site.id, site.slug)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition cursor-pointer"
                        >
                          {t("takedown")}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Suspend Modal */}
      <Modal
        isOpen={!!siteToSuspend}
        onClose={() => setSiteToSuspend(null)}
        title={t("suspendTitle")}
        description={t("suspendDescription", { title: siteToSuspend?.title || "" })}
      >
        <form onSubmit={handleSuspend} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">{t("suspendReason")}</label>
            <textarea
              required
              rows={3}
              value={suspendReason}
              onChange={(e) => setSuspendReason(e.target.value)}
              placeholder={t("suspendReasonPlaceholder")}
              className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 resize-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => setSiteToSuspend(null)}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={actionLoading}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <AlertOctagon className="w-3.5 h-3.5" />}
              <span>{t("confirmSuspend")}</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
