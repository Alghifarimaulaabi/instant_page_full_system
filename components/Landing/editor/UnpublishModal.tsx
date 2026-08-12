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
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-lg p-6 rounded-2xl shadow-2xl border space-y-6 bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-[var(--ink)]">
              Membatalkan Publikasi Situs
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={isUnpublishing}
            className="p-1.5 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Global Error Banner */}
        {unpublishError && (
          <div className="p-3.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{unpublishError}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="space-y-4">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Konfirmasi Unpublish</span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Anda yakin ingin membatalkan publikasi situs <strong>"{siteTitle}"</strong>?
            </p>
            <div className="p-2.5 bg-[var(--surface-soft)] rounded-xl border border-[var(--line)] text-xs font-mono font-semibold text-[var(--ink)] truncate">
              URL Publik: https://instan.page/{slug}
            </div>
          </div>

          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Setelah dipublikasikan dibatalkan, halaman publik situs Anda tidak akan dapat diakses lagi oleh pengunjung internet (akan menampilkan pesan <em>404 Not Found</em>). Data draft Anda tetap aman dan dapat dipublikasikan kembali kapan saja.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
          <button
            type="button"
            onClick={onClose}
            disabled={isUnpublishing}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition border border-[var(--line)] cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleUnpublish}
            disabled={isUnpublishing}
            style={{ background: '#d97706', color: '#ffffff' }}
            className="px-5 py-2 rounded-xl text-xs font-bold transition disabled:opacity-50 shadow-xs cursor-pointer flex items-center gap-2 hover:brightness-90"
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
