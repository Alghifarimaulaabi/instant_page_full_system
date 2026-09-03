"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { CheckCircle2, Sparkles, CreditCard, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PricingPlan, PendingWizardDraft } from "./types";

interface ConfirmationModalProps {
  selectedPlan: PricingPlan | null;
  pendingDraft: PendingWizardDraft | null;
  userEmail: string;
  formatPrice: (plan: PricingPlan) => string;
  paymentLoading: boolean;
  errorMessage: string | null;
  onProceedToPayment: () => void;
  onClose: () => void;
}

export function ConfirmationModal({
  selectedPlan,
  pendingDraft,
  userEmail,
  formatPrice,
  paymentLoading,
  errorMessage,
  onProceedToPayment,
  onClose,
}: ConfirmationModalProps) {
  const router = useRouter();
  const locale = useLocale();
  const isEn = locale === "en";

  if (!selectedPlan) return null;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      maxWidth="md"
      title={
        <span className="flex items-center gap-2 text-base font-black">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {isEn ? "Registration Successful! 🎉" : "Pendaftaran Berhasil! 🎉"}
        </span>
      }
      description={
        isEn
          ? "Your account is ready. Please proceed with payment to activate your plan and start editing your landing page."
          : "Akun Anda siap digunakan. Silakan lanjutkan pembayaran untuk mengaktifkan paket dan mulai mengedit landing page."
      }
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
                {isEn ? "Subscription Plan" : "Paket Langganan"}
              </span>
              <h4 className="text-sm font-extrabold text-[var(--ink)]">
                {isEn ? "Plan" : "Paket"} {selectedPlan.name}
              </h4>
            </div>
            <span className="text-base font-black text-emerald-600">
              {formatPrice(selectedPlan)}
            </span>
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
            <span>{isEn ? "Registered Account:" : "Akun Terdaftar:"}</span>
            <span className="font-semibold text-[var(--ink)]">
              {userEmail}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            disabled={paymentLoading}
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
            disabled={paymentLoading}
            onClick={() => router.push("/dashboard")}
            className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isEn ? "Go to Dashboard" : "Ke Halaman Dashboard"}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
