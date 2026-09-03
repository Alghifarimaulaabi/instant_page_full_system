"use client";

import React from "react";
import { Sparkles, FileEdit } from "lucide-react";
import { useLocale } from "next-intl";
import { PendingWizardDraft } from "./types";

interface PendingDraftBannerProps {
  draft: PendingWizardDraft | null;
}

export function PendingDraftBanner({ draft }: PendingDraftBannerProps) {
  const locale = useLocale();
  const isEn = locale === "en";

  if (!draft) return null;

  return (
    <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[var(--ink)] shadow-xs animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              {isEn ? "Draft Ready to Activate" : "Draft Siap Diaktifkan"}
            </span>
          </div>
          <p className="text-sm font-bold text-[var(--ink)] mt-0.5">
            {draft.title || (isEn ? "Your New Landing Page" : "Landing Page Baru Anda")}
          </p>
          <p className="text-xs text-[var(--muted)]">
            {isEn
              ? "Select a subscription plan below to complete payment and start customizing in the site editor."
              : "Pilih paket langganan di bawah untuk menyelesaikan pembayaran dan langsung masuk ke Editor Situs."}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0 self-end sm:self-center">
        <FileEdit className="w-4 h-4" />
        <span>{isEn ? "Selected Template" : "Template Terpilih"}</span>
      </div>
    </div>
  );
}
