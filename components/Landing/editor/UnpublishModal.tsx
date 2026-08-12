"use client";

import React, { useState } from "react";
import { AlertOctagon, AlertTriangle, X, Loader2 } from "lucide-react";

interface UnpublishModalProps {
  siteId: string;
  siteTitle: string;
  slug: string;
  open: boolean;
  onClose: () => void;
  onUnpublished: (updatedSite: { id: string; slug: string; status: string }) => void;
}

export default function UnpublishModal({
  siteId,
  siteTitle,
  slug,
  open,
  onClose,
  onUnpublished,
}: UnpublishModalProps) {
  const [isUnpublishing, setIsUnpublishing] = useState(false);
  const [unpublishError, setUnpublishError] = useState<string | null>(null);

  const handleUnpublish = async () => {
    setIsUnpublishing(true);
    setUnpublishError(null);

    try {
      const res = await fetch(`/api/sites/${siteId}/unpublish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const json = await res.json();

      if (res.ok && json.success) {
        onUnpublished({
          id: siteId,
          slug: json.data?.slug || slug,
          status: "draft",
        });
        onClose();
      } else {
        setUnpublishError(
          json.error?.message || "Gagal membatalkan publikasi situs. Silakan coba lagi."
        );
      }
    } catch (err) {
      console.error("Unpublish error:", err);
      setUnpublishError("Terjadi kesalahan jaringan saat membatalkan publikasi situs.");
    } finally {
      setIsUnpublishing(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-lg p-6 rounded-2xl shadow-2xl border space-y-6 bg-white text-slate-900 border-slate-200 animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-slate-900">
              Membatalkan Publikasi Situs
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={isUnpublishing}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Global Error Banner */}
        {unpublishError && (
          <div className="p-3.5 rounded-xl text-xs font-semibold bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{unpublishError}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="space-y-4">
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>Konfirmasi Unpublish</span>
            </div>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              Anda yakin ingin membatalkan publikasi situs <strong className="text-slate-900">"{siteTitle}"</strong>?
            </p>
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs font-mono font-bold text-slate-900 truncate shadow-2xs">
              URL Publik: https://instan.page/{slug}
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Setelah dipublikasikan dibatalkan, halaman publik situs Anda tidak akan dapat diakses lagi oleh pengunjung internet (akan menampilkan pesan <em>404 Not Found</em>). Data draft Anda tetap aman dan dapat dipublikasikan kembali kapan saja.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            disabled={isUnpublishing}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 transition border border-slate-300 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleUnpublish}
            disabled={isUnpublishing}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition disabled:opacity-50 shadow-xs cursor-pointer flex items-center gap-2"
          >
            {isUnpublishing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Membatalkan...</span>
              </>
            ) : (
              <>
                <span>Ya, Unpublish Situs</span>
                <AlertOctagon className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
