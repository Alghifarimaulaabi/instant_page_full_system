"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Sparkles } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PendingWizardDraft, CreatedSiteData } from "./types";

interface PaymentSuccessModalProps {
  createdSite: CreatedSiteData | null;
  pendingDraft: PendingWizardDraft | null;
  onOpenEditor: () => void;
}

export function PaymentSuccessModal({
  createdSite,
  pendingDraft,
  onOpenEditor,
}: PaymentSuccessModalProps) {
  const router = useRouter();

  return (
    <Modal
      isOpen={true}
      onClose={() => router.push("/dashboard")}
      maxWidth="md"
      title={
        <span className="flex items-center gap-2 text-base font-black text-emerald-600">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          Pembayaran Berhasil! 🎉
        </span>
      }
      description="Paket langganan Anda telah aktif dan halaman situs Anda telah berhasil dibuat sesuai template yang dipilih."
    >
      <div className="space-y-5 text-center py-2">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
          <Sparkles className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-black text-[var(--ink)]">
            {createdSite?.title || pendingDraft?.title || "Landing Page Anda Siap Diedit"}
          </h3>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto">
            Buka editor sekarang untuk mengubah teks, gambar, formulir, dan mempublikasikan landing page Anda.
          </p>
        </div>

        {createdSite?.slug && (
          <div className="p-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] text-xs font-mono text-emerald-700 dark:text-emerald-300">
            instan.page/{createdSite.slug}
          </div>
        )}

        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={onOpenEditor}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Edit Halaman di Editor Situs →</span>
          </button>

          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center cursor-pointer"
          >
            <span>Ke Halaman Dashboard</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
