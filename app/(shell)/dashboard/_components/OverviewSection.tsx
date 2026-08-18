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
} from "lucide-react";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import LeadsAnalyticsChart from "./LeadsAnalyticsChart";
import { Site, Lead, ActivePlan, DashboardView } from "../_types";

interface OverviewSectionProps {
  session: any;
  sites: Site[];
  leads: Lead[];
  loading: boolean;
  activePlan: ActivePlan;
  onCreateClick: () => void;
  onViewChange: (view: DashboardView) => void;
}

export default function OverviewSection({
  session,
  sites,
  leads,
  loading,
  activePlan,
  onCreateClick,
  onViewChange,
}: OverviewSectionProps) {
  const publishedCount = sites.filter((s) => s.status === "published").length;

  return (
    <section className="space-y-8 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
            Dashboard Ringkasan
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[var(--ink)]">
            Halo, {session?.user?.name || "Kreator"}!
          </h1>
          <p className="text-xs md:text-sm text-[var(--muted)] mt-1">
            Kelola landing page bisnis Anda, lihat prospek masuk, dan perbarui konten dengan praktis.
          </p>
        </div>
        <button
          onClick={onCreateClick}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Landing Page Baru</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">Total Landing Page</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{sites.length}</strong>
            <span className="text-[11px] text-[var(--muted)]">Dari kuota {activePlan.maxSites} slot situs</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">Halaman Dipublikasikan</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600">
              <Rocket className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{publishedCount}</strong>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              {publishedCount > 0 ? "Situs siap dipromosikan" : "Belum ada situs live"}
            </span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">Total Leads & WA</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{leads.length}</strong>
            <span className="text-[11px] text-[var(--muted)]">Prospek masuk dari seluruh situs</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">Paket Aktif</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block">{activePlan.name}</strong>
            <button
              onClick={() => onViewChange("billing")}
              className="text-[11px] font-bold text-emerald-600 hover:underline inline-flex items-center gap-1 cursor-pointer mt-0.5"
            >
              Lihat Detail Paket &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <LeadsAnalyticsChart />

      {/* Main Overview Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Sites Panel */}
        <div className="lg:col-span-2 p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-500" />
              Situs Terbaru
            </h3>
            <button
              onClick={() => onViewChange("pages")}
              className="text-xs font-bold text-emerald-600 hover:underline"
            >
              Lihat Semua ({sites.length})
            </button>
          </div>

          {loading ? (
            <LoadingState label="Memuat situs..." minHeight="min-h-[160px]" />
          ) : sites.length === 0 ? (
            <EmptyState
              title="Belum ada landing page"
              description="Buat landing page pertama Anda hanya dalam 2 menit dengan builder praktis kami."
              action={
                <button
                  onClick={onCreateClick}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
                >
                  Buat Sekarang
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
                      <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[var(--muted)]">
                        <span className="flex items-center gap-1" title="Pengunjung Unik">
                          <Users className="w-3 h-3 text-purple-500" />
                          <strong className="text-[var(--ink)] font-bold">{site.analytics?.visitors ?? 0}</strong> pengunjung
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1" title="Total Tayangan">
                          <Eye className="w-3 h-3 text-sky-500" />
                          <strong className="text-[var(--ink)] font-bold">{site.analytics?.views ?? 0}</strong> tayangan
                        </span>
                        {(site.analytics?.todayViews ?? 0) > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                              +{site.analytics?.todayViews} hari ini
                            </span>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 mt-1.5 text-[10px] text-[var(--muted)]">
                        <Lock className="w-3 h-3 text-purple-500" />
                        <span>Insight pengunjung tersedia di paket <strong>Growth & Pro</strong></span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/editor/${site.id}`}
                      className="px-3 py-1.5 border border-[var(--line)] bg-[var(--surface)] hover:bg-emerald-600 hover:border-emerald-600 text-[var(--ink)] hover:text-white text-xs font-bold rounded-lg transition flex items-center gap-1"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </Link>
                    {site.status === "published" && (
                      <a
                        href={`/${site.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg border border-[var(--line)] text-[var(--ink)] hover:text-emerald-500 bg-[var(--surface-soft)] hover:bg-[var(--surface)] transition flex items-center justify-center"
                        title="Preview Live"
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
        <div className="p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-500" />
              Prospek Terbaru
            </h3>
            <button
              onClick={() => onViewChange("leads")}
              className="text-xs font-bold text-emerald-600 hover:underline"
            >
              Lihat Semua
            </button>
          </div>

          {leads.length === 0 ? (
            <EmptyState
              title="Belum ada prospek"
              description="Formulir di landing page Anda belum menerima respon pelanggan."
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
                      {lead.name || "Anonim"}
                    </strong>
                    <span className="text-[10px] text-[var(--muted)]">
                      {new Date(lead.createdAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--muted)] truncate">
                    {lead.message || lead.phone || "Prospek baru"}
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
