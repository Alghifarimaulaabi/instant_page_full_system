"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { CheckCircle2, Sparkles, ArrowRight, LayoutDashboard, Globe, Clock, Loader2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PendingWizardDraft, CreatedSiteData } from "./types";

interface PaymentSuccessModalProps {
  createdSite: CreatedSiteData | null;
  pendingDraft: PendingWizardDraft | null;
  countdown?: number;
  isPreparing?: boolean;
  onOpenEditor: () => void;
  onClose?: () => void;
}

export function PaymentSuccessModal({
  createdSite,
  pendingDraft,
  countdown = 3,
  isPreparing = false,
  onOpenEditor,
  onClose,
}: PaymentSuccessModalProps) {
  const router = useRouter();
  const locale = useLocale();
  const isEn = locale === "en";

  const handleDashboardRedirect = () => {
    if (onClose) onClose();
    router.push("/dashboard");
  };

  const siteTitle =
    createdSite?.title ||
    pendingDraft?.title ||
    (isEn ? "Your Landing Page" : "Landing Page Anda");
  const siteSlug = createdSite?.slug;

  return (
    <Modal
      isOpen={true}
      onClose={handleDashboardRedirect}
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

        {/* Site Details Card */}
        <div className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] space-y-2 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {isEn ? "Site Ready to Edit" : "Situs Siap Diedit"}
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
                ? "Your template has been set up and is ready to customize in the Editor."
                : "Template telah disesuaikan dan siap Anda kustomisasi di Editor."}
            </p>
          )}
        </div>

        {/* Notice & Countdown Alert */}
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-950 dark:text-emerald-100 text-left space-y-2">
          <div className="flex items-start gap-2.5">
            {isPreparing ? (
              <Loader2 className="w-4 h-4 text-emerald-600 animate-spin shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
            )}
            <div className="text-xs space-y-0.5">
              <p className="font-bold text-[var(--ink)]">
                {isPreparing
                  ? isEn
                    ? "Preparing your site editor session..."
                    : "Menyiapkan sesi editor situs Anda..."
                  : isEn
                  ? `Redirecting to the Site Editor in ${countdown} seconds...`
                  : `Mengarahkan langsung ke Editor Situs dalam ${countdown} detik...`}
              </p>
              <p className="text-[11px] text-[var(--muted)]">
                {isEn
                  ? "You can enter now or the system will redirect you automatically."
                  : "Anda dapat langsung masuk sekarang atau sistem akan mengalihkan secara otomatis."}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          {!isPreparing && countdown >= 0 && (
            <div className="w-full bg-emerald-200 dark:bg-emerald-950 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-1000 ease-linear"
                style={{
                  width: `${Math.max(0, Math.min(100, ((4 - countdown) / 4) * 100))}%`,
                }}
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={onOpenEditor}
            disabled={isPreparing}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-60"
          >
            {isPreparing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isEn ? "Preparing Editor..." : "Menyiapkan Editor..."}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{isEn ? "Open Editor Now" : "Buka Editor Sekarang"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDashboardRedirect}
            className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[var(--muted)]" />
            <span>{isEn ? "Or Go to Dashboard" : "Atau Menuju ke Dashboard"}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
