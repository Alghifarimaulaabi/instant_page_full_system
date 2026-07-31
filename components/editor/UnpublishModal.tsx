"use client";

import React, { useState } from "react";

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg p-6 rounded-2xl shadow-2xl border space-y-6 bg-white animate-in zoom-in-95 duration-150"
        style={{
          backgroundColor: "var(--ip-surface, #ffffff)",
          borderColor: "var(--ip-border, #e5e7eb)",
        }}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚫</span>
            <h2 className="text-lg font-bold text-gray-900">
              Membatalkan Publikasi Situs
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={isUnpublishing}
            className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer p-1 rounded-lg hover:bg-gray-100 transition-all"
          >
            &times;
          </button>
        </div>

        {/* Global Error Banner */}
        {unpublishError && (
          <div className="p-3.5 rounded-xl text-xs font-semibold bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
            <span>⚠️</span>
            <span>{unpublishError}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="space-y-4">
          <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <span>⚠️</span>
              <span>Konfirmasi Unpublish</span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              Anda yakin ingin membatalkan publikasi situs <strong>"{siteTitle}"</strong>?
            </p>
            <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs font-mono font-semibold text-gray-700 truncate">
              URL Publik: https://instan.page/{slug}
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            Setelah dipublikasikan dibatalkan, halaman publik situs Anda tidak akan dapat diakses lagi oleh pengunjung internet (akan menampilkan pesan <em>404 Not Found</em>). Data draft Anda tetap aman dan dapat dipublikasikan kembali kapan saja.
          </p>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            disabled={isUnpublishing}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-all cursor-pointer border border-gray-200"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleUnpublish}
            disabled={isUnpublishing}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-all disabled:opacity-50 shadow-sm cursor-pointer flex items-center gap-2"
          >
            {isUnpublishing ? (
              <>
                <span className="animate-spin w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full" />
                <span>Membatalkan...</span>
              </>
            ) : (
              <>
                <span>Ya, Unpublish Situs</span>
                <span>🚫</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
