"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { PendingWizardDraft } from "./types";

interface PendingDraftBannerProps {
  draft: PendingWizardDraft | null;
}

export function PendingDraftBanner({ draft }: PendingDraftBannerProps) {
  if (!draft) return null;

  return (
    <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-950 dark:text-emerald-200 flex items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-emerald-600 text-white shrink-0 shadow-xs">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Template Terpilih Siap Diaktifkan
          </p>
          <h4 className="text-sm font-extrabold text-[#071A17] dark:text-white">
            {draft.title || "Landing Page Kustom Anda"}
          </h4>
        </div>
      </div>
      <span className="text-[11px] font-bold px-3 py-1 bg-emerald-600 text-white rounded-full shrink-0">
        Langkah Terakhir: Pilih Paket
      </span>
    </div>
  );
}
