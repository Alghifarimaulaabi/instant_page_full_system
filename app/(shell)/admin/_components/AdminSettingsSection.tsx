"use client";

import React from "react";
import {
  Settings,
  Shield,
  Server,
  Database,
  Mail,
  CreditCard,
  HardDrive,
  RefreshCw,
  Check,
  AlertTriangle,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import LoadingState from "@/components/ui/LoadingState";
import { useAdminSettings } from "../_hooks/useAdminSettings";

interface AdminSettingsSectionProps {
  purgeSlug: string;
  setPurgeSlug: (slug: string) => void;
  purgeStatus: string | null;
  handleCachePurge: (e: React.FormEvent) => void;
}

export default function AdminSettingsSection({
  purgeSlug,
  setPurgeSlug,
  purgeStatus,
  handleCachePurge,
}: AdminSettingsSectionProps) {
  const { settingsData, loading, error, maintenanceMode, toggleMaintenanceMode, refreshSettings } =
    useAdminSettings();

  if (loading) {
    return <LoadingState label="Memuat pengaturan platform..." minHeight="min-h-[300px]" />;
  }

  if (error) {
    return (
      <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold flex items-center justify-between">
        <span>{error}</span>
        <button
          onClick={refreshSettings}
          className="px-3 py-1 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  const health = settingsData?.health;
  const system = settingsData?.system;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-emerald-500" />
            Pengaturan Platform & System Health
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Konfigurasi sistem global, status kesehatan infrastruktur, dan pemeliharaan platform.
          </p>
        </div>

        <button
          onClick={refreshSettings}
          className="px-3.5 py-2 border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Cek Ulang Status</span>
        </button>
      </div>

      {/* System Health Indicators */}
      <section className="space-y-4">
        <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
          <Server className="w-4 h-4 text-emerald-500" />
          Status Kesehatan Infrastruktur
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Database */}
          <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[var(--ink)]">Database (PostgreSQL)</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                  {health?.database || "Operational"}
                </span>
              </div>
            </div>
          </div>

          {/* Storage MinIO */}
          <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[var(--ink)]">Object Storage (MinIO)</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                  {health?.storage || "Operational"}
                </span>
              </div>
            </div>
          </div>

          {/* Mailer */}
          <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[var(--ink)]">Email Service (Nodemailer)</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                  {health?.mailer || "Operational"}
                </span>
              </div>
            </div>
          </div>

          {/* Midtrans */}
          <div className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[var(--ink)]">Payment Gateway (Midtrans)</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                  {health?.paymentGateway || "Operational"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Cache Purge Widget */}
      <section className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl space-y-4 shadow-xs">
        <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-emerald-500" />
          Pembersihan Cache CDN Global
        </h2>
        <p className="text-xs text-[var(--muted)]">
          Manajemen pembersihan cache tingkat platform untuk penyegaran konten instan di CDN & browser edge.
        </p>

        {purgeStatus && (
          <div className="text-xs font-bold p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{purgeStatus}</span>
          </div>
        )}

        <form onSubmit={handleCachePurge} className="flex gap-3 max-w-lg">
          <input
            type="text"
            placeholder="Ketik slug website (kosongkan untuk bersihkan semua)"
            value={purgeSlug}
            onChange={(e) => setPurgeSlug(e.target.value)}
            className="flex-1 px-3.5 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 transition"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Purge Cache</span>
          </button>
        </form>
      </section>

      {/* System Preferences & Maintenance */}
      <section className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl space-y-6 shadow-xs">
        <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
          <Shield className="w-4 h-4 text-amber-500" />
          Informasi Platform & Mode Pemeliharaan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-[var(--line)] text-xs">
              <span className="font-bold text-[var(--muted)]">Nama Platform</span>
              <span className="font-extrabold text-[var(--ink)]">{system?.platformName || "InstanPage Core Engine"}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-[var(--line)] text-xs">
              <span className="font-bold text-[var(--muted)]">Versi Engine</span>
              <span className="font-mono text-[var(--ink)]">{system?.version || "1.2.0"}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-[var(--line)] text-xs">
              <span className="font-bold text-[var(--muted)]">Lingkungan (Environment)</span>
              <span className="font-mono uppercase text-emerald-600 dark:text-emerald-400 font-extrabold">
                {system?.environment || "development"}
              </span>
            </div>
          </div>

          <div className="p-4 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-[var(--ink)]">Mode Pemeliharaan (Maintenance Mode)</p>
                <p className="text-[11px] text-[var(--muted)] mt-0.5">
                  Membatasi akses publik sementara waktu untuk pemeliharaan rutin.
                </p>
              </div>

              <button
                onClick={toggleMaintenanceMode}
                className="text-2xl transition cursor-pointer"
                title="Toggle Maintenance Mode"
              >
                {maintenanceMode ? (
                  <ToggleRight className="w-8 h-8 text-amber-500" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-[var(--muted)]" />
                )}
              </button>
            </div>

            {maintenanceMode && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 rounded-lg text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Mode Pemeliharaan sedang Aktif! Pengunjung umum akan melihat halaman pemeliharaan.</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
