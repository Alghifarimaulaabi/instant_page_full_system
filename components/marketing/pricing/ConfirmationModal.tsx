"use client";

import React from "react";
import { useLocale } from "next-intl";
import {
  CheckCircle2,
  Sparkles,
  CreditCard,
  ArrowRight,
  Loader2,
  AlertCircle,
  LayoutDashboard,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PricingPlan, PendingWizardDraft } from "./types";

export interface ActiveSubscriptionSummary {
  hasActivePlan: boolean;
  planName: string | null;
  canCreateSite: boolean;
}

interface ConfirmationModalProps {
  selectedPlan: PricingPlan | null;
  pendingDraft: PendingWizardDraft | null;
  userEmail: string;
  authOrigin?: "register" | "login" | null;
  activeSubInfo?: ActiveSubscriptionSummary;
  formatPrice: (plan: PricingPlan) => string;
  paymentLoading: boolean;
  actionLoading?: "editor" | "dashboard" | null;
  errorMessage: string | null;
  onProceedToPayment: () => void;
  onContinueToEditor: () => void;
  onContinueToDashboard: () => void;
  onClose: () => void;
}

export function ConfirmationModal({
  selectedPlan,
  pendingDraft,
  userEmail,
  authOrigin = null,
  activeSubInfo,
  formatPrice,
  paymentLoading,
  actionLoading = null,
  errorMessage,
  onProceedToPayment,
  onContinueToEditor,
  onContinueToDashboard,
  onClose,
}: ConfirmationModalProps) {
  const locale = useLocale();
  const isEn = locale === "en";

  if (!selectedPlan) return null;

  const canDirectLaunch = Boolean(activeSubInfo?.canCreateSite && pendingDraft);
  const isBusy = paymentLoading || actionLoading !== null;

  const modalTitle = canDirectLaunch
    ? isEn
      ? "Account Ready! 🎉"
      : "Akun Siap Digunakan! 🎉"
    : authOrigin === "login"
    ? isEn
      ? "Signed In Successfully! 🎉"
      : "Berhasil Masuk! 🎉"
    : isEn
    ? "Registration Successful! 🎉"
    : "Pendaftaran Berhasil! 🎉";

  const modalDescription = canDirectLaunch
    ? isEn
      ? "Your account already has an active plan. You can open your chosen template directly in the Editor Page or save it to your Client Dashboard."
      : "Akun Anda sudah memiliki paket aktif. Langsung lanjutkan ke Editor Page sesuai template yang dipilih atau simpan website ke Dashboard Client."
    : isEn
    ? "Your account is ready. Please proceed with payment to activate your plan and start editing your landing page."
    : "Akun Anda siap digunakan. Silakan lanjutkan pembayaran untuk mengaktifkan paket dan mulai mengedit landing page.";

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      maxWidth="md"
      title={
        <span className="flex items-center gap-2 text-base font-black">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {modalTitle}
        </span>
      }
      description={modalDescription}
    >
      <div className="space-y-5">
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Order Summary Box */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">
                {canDirectLaunch
                  ? isEn
                    ? "Active Subscription"
                    : "Paket Aktif Anda"
                  : isEn
                  ? "Subscription Plan"
                  : "Paket Langganan"}
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)]">
                {canDirectLaunch
                  ? `${isEn ? "Plan" : "Paket"} ${activeSubInfo?.planName || selectedPlan.name}`
                  : `${isEn ? "Plan" : "Paket"} ${selectedPlan.name}`}
              </h4>
            </div>
            {canDirectLaunch ? (
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                {isEn ? "Active" : "Aktif"}
              </span>
            ) : (
              <span className="text-base font-black text-emerald-600">
                {formatPrice(selectedPlan)}
              </span>
            )}
          </div>

          {pendingDraft && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--muted)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                {isEn ? "Selected Template:" : "Template Terpilih:"}
              </span>
              <span className="font-bold text-[var(--ink)] truncate max-w-[200px]">
                {pendingDraft.title || (isEn ? "Custom Template" : "Template Kustom")}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[var(--muted)]">
            <span>{isEn ? "Account:" : "Akun Terdaftar:"}</span>
            <span className="font-semibold text-[var(--ink)]">
              {userEmail}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        {canDirectLaunch ? (
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={isBusy}
              onClick={onContinueToEditor}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-95"
            >
              {actionLoading === "editor" ? (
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
              disabled={isBusy}
              onClick={onContinueToDashboard}
              className="w-full py-3 bg-[var(--surface)] hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {actionLoading === "dashboard" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isEn ? "Saving to Dashboard..." : "Menyimpan ke Dashboard..."}</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? "Continue to Dashboard" : "Lanjutkan ke Dashboard"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isBusy}
              onClick={onProceedToPayment}
              className="w-full py-2 text-[var(--muted)] hover:text-[var(--ink)] font-semibold text-[11px] transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>
                {paymentLoading
                  ? isEn
                    ? "Preparing Midtrans Snap..."
                    : "Menyiapkan Midtrans Snap..."
                  : isEn
                  ? `Or purchase/upgrade to ${selectedPlan.name} (${formatPrice(selectedPlan)})`
                  : `Atau beli / upgrade ke paket ${selectedPlan.name} (${formatPrice(selectedPlan)})`}
              </span>
            </button>
          </div>
        ) : (
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={isBusy}
              onClick={onProceedToPayment}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-95"
            >
              {paymentLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isEn ? "Preparing Midtrans Snap..." : "Menyiapkan Midtrans Snap..."}</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>{isEn ? "Proceed to Payment" : "Lanjutkan Pembayaran"}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isBusy}
              onClick={onContinueToDashboard}
              className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {actionLoading === "dashboard" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isEn ? "Redirecting..." : "Mengalihkan..."}</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5 text-[var(--muted)]" />
                  <span>{isEn ? "Continue to Dashboard" : "Lanjutkan ke Dashboard"}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
