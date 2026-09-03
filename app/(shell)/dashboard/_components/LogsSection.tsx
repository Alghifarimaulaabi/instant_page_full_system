"use client";

import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  Globe,
  Rocket,
  Square,
  Settings,
  Trash2,
  Copy,
  Image as ImageIcon,
  LogIn,
  UserCheck,
  Mail,
  KeyRound,
  Download,
  AlertTriangle,
  CreditCard,
  Users,
  Activity,
  Clock,
  Shield,
  Search,
  Filter,
} from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import { ActivityLogItem } from "../_types";

interface LogsSectionProps {
  activityLogs: ActivityLogItem[];
  loadingLogs: boolean;
}

interface ParsedActivity {
  title: string;
  description: string;
  category: "site" | "security" | "lead" | "billing" | "system";
  icon: React.ElementType;
  iconColor: string;
  badgeBg: string;
}

function parseActivity(activity: string, details?: Record<string, unknown> | null, locale = "id"): ParsedActivity {
  const code = (activity || "").toUpperCase();
  const d = details || {};
  const isEn = locale === "en";

  switch (code) {
    case "CREATE_SITE":
      return {
        title: isEn ? "Create New Landing Page" : "Membuat Landing Page Baru",
        description: d.title
          ? isEn
            ? `Site "${d.title}" successfully initialized.`
            : `Situs "${d.title}" berhasil diinisialisasi.`
          : isEn
          ? "New landing page successfully created."
          : "Landing page baru berhasil dibuat.",
        category: "site",
        icon: Globe,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      };

    case "PUBLISH_SITE":
    case "SITE_PUBLISH":
      return {
        title: isEn ? "Publish Landing Page" : "Publikasi Landing Page",
        description: d.title
          ? isEn
            ? `Site "${d.title}" is now published and live to the public.`
            : `Situs "${d.title}" berhasil dipublikasikan dan live ke publik.`
          : isEn
          ? "Site successfully published to public URL."
          : "Situs berhasil dipublikasikan ke URL publik.",
        category: "site",
        icon: Rocket,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      };

    case "UNPUBLISH_SITE":
    case "SITE_UNPUBLISH":
      return {
        title: isEn ? "Unpublish Landing Page" : "Menonaktifkan Publikasi",
        description: d.title
          ? isEn
            ? `Site "${d.title}" reverted to draft status.`
            : `Situs "${d.title}" dikembalikan ke status draft.`
          : isEn
          ? "Site publication status changed to draft."
          : "Status publikasi situs diubah menjadi draft.",
        category: "site",
        icon: Square,
        iconColor: "text-amber-600 dark:text-amber-400",
        badgeBg: "bg-amber-500/10 border-amber-500/20",
      };

    case "UPDATE_SITE":
    case "UPDATE_SETTINGS":
    case "SITE_SETTINGS_UPDATE":
      return {
        title: isEn ? "Site Settings Update" : "Pembaruan Pengaturan Situs",
        description: d.title
          ? isEn
            ? `SEO & details on site "${d.title}" were updated.`
            : `Pengaturan SEO & informasi pada situs "${d.title}" diperbarui.`
          : isEn
          ? "Landing page settings saved successfully."
          : "Pengaturan landing page berhasil disimpan.",
        category: "site",
        icon: Settings,
        iconColor: "text-sky-600 dark:text-sky-400",
        badgeBg: "bg-sky-500/10 border-sky-500/20",
      };

    case "DUPLICATE_SITE":
      return {
        title: isEn ? "Duplicate Landing Page" : "Duplikasi Landing Page",
        description: d.title
          ? isEn
            ? `A new copy of "${d.title}" was successfully created.`
            : `Salinan baru dari situs "${d.title}" berhasil dibuat.`
          : isEn
          ? "Landing page duplicated successfully."
          : "Landing page berhasil digandakan.",
        category: "site",
        icon: Copy,
        iconColor: "text-indigo-600 dark:text-indigo-400",
        badgeBg: "bg-indigo-500/10 border-indigo-500/20",
      };

    case "DELETE_SITE":
      return {
        title: isEn ? "Delete Landing Page" : "Menghapus Landing Page",
        description: d.title
          ? isEn
            ? `Site "${d.title}" has been permanently deleted.`
            : `Situs "${d.title}" telah dihapus secara permanen.`
          : isEn
          ? "Landing page permanently deleted."
          : "Landing page telah dihapus permanen.",
        category: "site",
        icon: Trash2,
        iconColor: "text-rose-600 dark:text-rose-400",
        badgeBg: "bg-rose-500/10 border-rose-500/20",
      };

    case "UPLOAD_MEDIA":
    case "MEDIA_UPLOAD":
      return {
        title: isEn ? "Upload Media / Image" : "Upload Gambar / Media",
        description: d.filename
          ? isEn
            ? `Media file "${d.filename}" uploaded successfully to storage.`
            : `File gambar "${d.filename}" berhasil diunggah ke storage.`
          : isEn
          ? "New media file uploaded successfully."
          : "File media baru berhasil diunggah.",
        category: "site",
        icon: ImageIcon,
        iconColor: "text-purple-600 dark:text-purple-400",
        badgeBg: "bg-purple-500/10 border-purple-500/20",
      };

    case "LOGIN":
    case "LOGIN_SUCCESS":
      return {
        title: isEn ? "Account Login" : "Masuk ke Akun",
        description: d.provider
          ? isEn
            ? `Logged in successfully via ${d.provider}.`
            : `Berhasil login melalui ${d.provider}.`
          : isEn
          ? "Account login session started successfully."
          : "Sesi login akun berhasil dimulai.",
        category: "security",
        icon: LogIn,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      };

    case "REGISTER_SUCCESS":
      return {
        title: isEn ? "New Account Registration" : "Pendaftaran Akun Baru",
        description: isEn
          ? "Welcome! Your Instan[page] account has been successfully registered."
          : "Selamat datang! Akun Instan[page] Anda berhasil didaftarkan.",
        category: "security",
        icon: UserCheck,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      };

    case "CHANGE_EMAIL":
    case "EMAIL_CHANGE_REQUEST":
      return {
        title: isEn ? "Email Address Change" : "Perubahan Alamat Email",
        description: d.newEmail
          ? isEn
            ? `Email change verification to ${d.newEmail} processed.`
            : `Verifikasi perubahan email ke ${d.newEmail} telah diproses.`
          : isEn
          ? "Account email update request submitted."
          : "Permintaan pembaruan email akun berhasil dikirim.",
        category: "security",
        icon: Mail,
        iconColor: "text-amber-600 dark:text-amber-400",
        badgeBg: "bg-amber-500/10 border-amber-500/20",
      };

    case "CHANGE_PASSWORD":
    case "PASSWORD_UPDATE":
      return {
        title: isEn ? "Password Update" : "Pembaruan Kata Sandi",
        description: isEn
          ? "Your account password was updated securely."
          : "Kata sandi akun Anda berhasil diperbarui dengan aman.",
        category: "security",
        icon: KeyRound,
        iconColor: "text-amber-600 dark:text-amber-400",
        badgeBg: "bg-amber-500/10 border-amber-500/20",
      };

    case "EXPORT_DATA":
    case "PDP_DATA_EXPORT":
      return {
        title: isEn ? "Personal Data Export (PDP)" : "Ekspor Data Pribadi (UU PDP)",
        description: d.format
          ? isEn
            ? `Personal data archive in ${(d.format as string).toUpperCase()} format downloaded.`
            : `File arsip data pribadi format ${(d.format as string).toUpperCase()} berhasil diunduh.`
          : isEn
          ? "Personal data archive export processed."
          : "Ekspor arsip data pribadi Anda berhasil diproses.",
        category: "security",
        icon: Download,
        iconColor: "text-sky-600 dark:text-sky-400",
        badgeBg: "bg-sky-500/10 border-sky-500/20",
      };

    case "REQUEST_ACCOUNT_DELETION":
      return {
        title: isEn ? "Account Deletion Request" : "Permohonan Penghapusan Akun",
        description: isEn
          ? "Permanent account deletion request has been recorded in the system."
          : "Permohonan hapus akun permanen telah dicatat dalam sistem.",
        category: "security",
        icon: AlertTriangle,
        iconColor: "text-rose-600 dark:text-rose-400",
        badgeBg: "bg-rose-500/10 border-rose-500/20",
      };

    case "PAYMENT_SUCCESS":
    case "UPGRADE_SUBSCRIPTION":
    case "BILLING_PAYMENT":
      return {
        title: isEn ? "Payment & Subscription Activation" : "Pembayaran & Aktivasi Paket",
        description: d.plan
          ? isEn
            ? `Subscription plan ${d.plan} activated via Midtrans.`
            : `Paket langganan ${d.plan} berhasil diaktifkan via Midtrans.`
          : isEn
          ? "Subscription payment processed successfully."
          : "Transaksi pembayaran paket langganan berhasil.",
        category: "billing",
        icon: CreditCard,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      };

    case "NEW_LEAD":
    case "LEAD_SUBMISSION":
      return {
        title: isEn ? "New Lead Received" : "Prospek / Leads Masuk",
        description: d.name
          ? isEn
            ? `New lead from ${d.name} (${d.phone || "WhatsApp"}) recorded.`
            : `Pesan baru dari ${d.name} (${d.phone || "WhatsApp"}) berhasil tercatat.`
          : isEn
          ? "New prospect submitted contact form on your landing page."
          : "Prospek baru mengisi formulir kontak di landing page Anda.",
        category: "lead",
        icon: Users,
        iconColor: "text-purple-600 dark:text-purple-400",
        badgeBg: "bg-purple-500/10 border-purple-500/20",
      };

    default:
      // Format generic codes gracefully without JSON dump
      const formattedTitle = activity
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      
      const summaryDetail = Object.entries(d)
        .filter(([k]) => !["userId", "id", "password"].includes(k))
        .map(([k, v]) => `${k}: ${String(v)}`)
        .slice(0, 2)
        .join(" • ");

      return {
        title: formattedTitle || (isEn ? "Account Activity" : "Aktivitas Akun"),
        description: summaryDetail || (isEn ? "System activity recorded." : "Aktivitas sistem berhasil dicatat."),
        category: "system",
        icon: Activity,
        iconColor: "text-[var(--ink)]",
        badgeBg: "bg-[var(--surface-soft)] border-[var(--line)]",
      };
  }
}

export default function LogsSection({ activityLogs, loadingLogs }: LogsSectionProps) {
  const t = useTranslations("Dashboard.logs");
  const locale = useLocale();
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredLogs = activityLogs.filter((log) => {
    const parsed = parseActivity(log.activity, log.details as Record<string, unknown> | null, locale);
    if (filterCategory !== "all" && parsed.category !== filterCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = parsed.title.toLowerCase().includes(q);
      const matchDesc = parsed.description.toLowerCase().includes(q);
      const matchCode = (log.activity || "").toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCode) return false;
    }
    return true;
  });

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      {/* Section Header */}
      <div className="border-b border-[var(--line)] pb-4">
        <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">{t("title")}</h1>
        <p className="text-xs text-[var(--muted)] mt-0.5">
          {t("subtitle")}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: "all", label: t("filterAll") },
            { id: "site", label: t("filterSite") },
            { id: "lead", label: t("filterLead") },
            { id: "billing", label: t("filterBilling") },
            { id: "security", label: t("filterSecurity") },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterCategory(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                filterCategory === tab.id
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 transition"
          />
        </div>
      </div>

      {/* Logs Timeline List */}
      {loadingLogs ? (
        <LoadingState label={t("loading")} />
      ) : filteredLogs.length === 0 ? (
        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDesc")}
        />
      ) : (
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-2xs divide-y divide-[var(--line)]">
          {filteredLogs.map((log) => {
            const parsed = parseActivity(log.activity, log.details as Record<string, unknown> | null, locale);
            const Icon = parsed.icon;

            return (
              <div
                key={log.id}
                className="p-4 sm:px-5 flex items-start justify-between gap-4 hover:bg-[var(--surface-soft)]/40 transition group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  {/* Category Icon */}
                  <div className={`p-2.5 rounded-xl border ${parsed.badgeBg} ${parsed.iconColor} shrink-0 mt-0.5 shadow-2xs`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Activity Details */}
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <strong className="text-xs font-bold text-[var(--ink)] block">
                        {parsed.title}
                      </strong>
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]">
                        {log.activity}
                      </span>
                    </div>

                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {parsed.description}
                    </p>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="flex items-center gap-1 text-[11px] text-[var(--muted)] font-medium shrink-0 pt-0.5 whitespace-nowrap">
                  <Clock className="w-3 h-3 text-[var(--muted)]" />
                  <span>
                    {new Date(log.createdAt).toLocaleString(locale === "id" ? "id-ID" : "en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
