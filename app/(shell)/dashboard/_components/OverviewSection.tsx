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
    <section className="space-y-6 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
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
        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink)]">Total Landing Page</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block leading-none">{sites.length}</strong>
            <span className="text-[11px] text-[var(--muted)] mt-1 block">Dari kuota {activePlan.maxSites} slot situs</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink)]">Halaman Dipublikasikan</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600">
              <Rocket className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block leading-none">{publishedCount}</strong>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 block">
              {publishedCount > 0 ? "Situs siap dipromosikan" : "Belum ada situs live"}
            </span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink)]">Total Leads & WA</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block leading-none">{leads.length}</strong>
            <span className="text-[11px] text-[var(--muted)] mt-1 block">Prospek masuk dari seluruh situs</span>
          </div>
        </div>

        <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink)]">Paket Aktif</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div>
            <strong className="text-2xl font-black text-[var(--ink)] block leading-none">{activePlan.name}</strong>
            <button
              onClick={() => onViewChange("billing")}
              className="text-[11px] font-bold text-emerald-600 hover:underline mt-1 cursor-pointer"
            >
              Lihat Detail Paket &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <LeadsAnalyticsChart />

      {/* Main Overview Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Quick Sites Panel */}
        <div className="lg:col-span-2 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3 border-b border-[var(--line)]">
            <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2">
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

          <div className="p-5 pt-4">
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
              <div className="space-y-2.5">
                {sites.slice(0, 4).map((site) => (
                  <div
                    key={site.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)]/60 hover:bg-[var(--surface-soft)] transition"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-xs font-extrabold text-[var(--ink)] truncate">{site.title}</h4>
                        <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                      </div>
                      <p className="text-[11px] font-mono text-[var(--muted)] truncate">
                        https://instan.page/{site.slug}
                      </p>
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
                          className="p-1.5 rounded-lg border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--line)] transition"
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
        </div>

        {/* Quick Leads Panel */}
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3 border-b border-[var(--line)]">
            <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2">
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

          <div className="p-5 pt-4">
            {leads.length === 0 ? (
              <EmptyState
                title="Belum ada prospek"
                description="Formulir di landing page Anda belum menerima respon pelanggan."
              />
            ) : (
              <div className="space-y-2.5">
                {leads.slice(0, 4).map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-start justify-between gap-3 p-3 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-1"
                  >
                    <div className="min-w-0 flex-1">
                      <strong className="text-xs font-bold text-[var(--ink)] truncate block">
                        {lead.name || "Anonim"}
                      </strong>
                      <p className="text-[11px] text-[var(--muted)] truncate">
                        {lead.message || lead.phone || "Prospek baru"}
                      </p>
                    </div>
                    <span className="text-[10px] text-[var(--muted)] shrink-0 mt-0.5">
                      {new Date(lead.createdAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
