"use client";

import React from "react";
import { useLocale } from "next-intl";
import { CheckCircle2, Sparkles, ArrowRight, LayoutDashboard, Globe, Loader2, AlertCircle } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PendingWizardDraft, CreatedSiteData } from "./types";

interface PaymentSuccessModalProps {
  createdSite: CreatedSiteData | null;
  pendingDraft: PendingWizardDraft | null;
  isPreparing?: boolean;
  actionLoading?: "editor" | "dashboard" | null;
  errorMessage?: string | null;
  onOpenEditor: () => void;
  onOpenDashboard: () => void;
}

export function PaymentSuccessModal({
  createdSite,
  pendingDraft,
  isPreparing = false,
  actionLoading = null,
  errorMessage = null,
  onOpenEditor,
  onOpenDashboard,
}: PaymentSuccessModalProps) {
  const locale = useLocale();
  const isEn = locale === "en";

  const isBusy = isPreparing || actionLoading !== null;

  const siteTitle =
    createdSite?.title ||
    pendingDraft?.title ||
    (isEn ? "Your Landing Page" : "Landing Page Anda");
  const siteSlug = createdSite?.slug;

  return (
    <Modal
      isOpen={true}
      onClose={isBusy ? () => {} : onOpenDashboard}
      maxWidth="md"
      showCloseButton={false}
      title={
        <span className="flex items-center gap-2 text-base font-black text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
          {isEn ? "Payment Successful! 🎉" : "Pembayaran Berhasil! 🎉"}
        </span>
      }
      description={
        isEn
          ? "Your subscription plan is now active and the Midtrans transaction has been verified."
          : "Paket langganan Anda telah aktif dan transaksi Midtrans berhasil diverifikasi."
      }
    >
      <div className="space-y-5 text-center py-1">
        {/* Animated Celebration Icon */}
        <div className="relative mx-auto w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center ring-8 ring-emerald-500/5">
          <Sparkles className="w-8 h-8 animate-pulse" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2 text-left">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Site Details Card */}
        <div className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] space-y-2 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {isPreparing
                ? isEn
                  ? "Saving Your Landing Page..."
                  : "Menyimpan Landing Page..."
                : isEn
                ? "Saved & Ready to Edit"
                : "Tersimpan & Siap Diedit"}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {isEn ? "Active" : "Aktif"}
            </span>
          </div>

          <h3 className="text-base font-black text-[var(--ink)] truncate">
            {siteTitle}
          </h3>

          {siteSlug ? (
            <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--muted)] truncate">
              <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>instan.page/{siteSlug}</span>
            </div>
          ) : (
            <p className="text-xs text-[var(--muted)]">
              {isEn
                ? "Your template is being prepared for the Page Editor and saved to your Client Dashboard."
                : "Template pilihan Anda sedang disiapkan untuk Editor Page dan disimpan ke Dashboard Client."}
            </p>
          )}
        </div>

        {/* Status Info Box */}
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-950 dark:text-emerald-100 text-left">
          <div className="flex items-start gap-2.5">
            {isPreparing ? (
              <Loader2 className="w-4 h-4 text-emerald-600 animate-spin shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            )}
            <div className="text-xs space-y-0.5">
              <p className="font-bold text-[var(--ink)]">
                {isPreparing
                  ? isEn
                    ? "Saving your landing page to your account..."
                    : "Menyimpan website landing page ke akun Anda..."
                  : isEn
                  ? "Your landing page has been saved to your dashboard!"
                  : "Website landing page Anda telah tersimpan di dashboard!"}
              </p>
              <p className="text-[11px] text-[var(--muted)]">
                {isEn
                  ? "Continue to the Page Editor to customize your template, or go to your Client Dashboard."
                  : "Klik Lanjutkan ke Editor Page untuk langsung mengedit template, atau Lanjutkan ke Dashboard untuk melihatnya di dashboard client."}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenEditor}
            disabled={isBusy}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-60"
          >
            {isPreparing || actionLoading === "editor" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isEn ? "Opening Editor Page..." : "Menyiapkan Editor Page..."}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{isEn ? "Continue to Editor Page" : "Lanjutkan ke Editor Page"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDashboard}
            disabled={isBusy}
            className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {actionLoading === "dashboard" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{isEn ? "Opening Dashboard..." : "Membuka Dashboard..."}</span>
              </>
            ) : (
              <>
                <LayoutDashboard className="w-3.5 h-3.5 text-[var(--muted)]" />
                <span>{isEn ? "Continue to Dashboard" : "Lanjutkan ke Dashboard"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
