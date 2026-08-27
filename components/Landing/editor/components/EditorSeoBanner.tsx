"use client";

import React from "react";
import { AlertTriangle, Search, X } from "lucide-react";
import type { SeoDataState } from "../types";

interface EditorSeoBannerProps {
  seoData: SeoDataState;
  isSeoIncomplete: boolean;
  seoBannerDismissed: boolean;
  onOpenSeoModal: () => void;
  onDismiss: () => void;
}

export function EditorSeoBanner({
  seoData,
  isSeoIncomplete,
  seoBannerDismissed,
  onOpenSeoModal,
  onDismiss,
}: EditorSeoBannerProps) {
  if (!isSeoIncomplete || seoBannerDismissed) return null;

  return (
    <div className="bg-amber-50/90 border-b border-amber-200/80 px-4 py-2 flex items-center justify-between gap-3 text-xs text-amber-900 z-20 shadow-2xs backdrop-blur-xs">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="flex items-center justify-center p-1 rounded-md bg-amber-100 text-amber-700 border border-amber-200/80 shrink-0">
          <AlertTriangle className="w-3.5 h-3.5" />
        </span>
        <p className="truncate font-medium">
          <strong className="font-semibold text-amber-950">SEO Belum Lengkap:</strong>{" "}
          <span className="text-amber-900/90">
            {!seoData.seoTitle && !seoData.seoDescription
              ? "SEO Title & Meta Description belum diisi."
              : !seoData.seoTitle
              ? "SEO Title belum diisi."
              : "Meta Description belum diisi."}{" "}
            Lengkapi agar halaman optimal di mesin pencari.
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onOpenSeoModal}
          className="px-3 py-1 rounded-md bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-xs transition-colors cursor-pointer shadow-2xs flex items-center gap-1.5"
        >
          <Search className="w-3 h-3" />
          <span>Lengkapi SEO</span>
        </button>
        <button
          onClick={onDismiss}
          className="p-1 rounded-md text-amber-600 hover:text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
          title="Tutup Peringatan"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default EditorSeoBanner;
