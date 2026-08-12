"use client";

import React, { useState } from "react";
import { AlertOctagon, AlertTriangle, Loader2 } from "lucide-react";
import Modal from "@/components/ui/Modal";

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

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-amber-500 shrink-0" />
          Membatalkan Publikasi Situs
        </span>
      }
      description="Situs Anda akan dinonaktifkan dan tidak dapat diakses publik."
    >
      <div className="space-y-4 text-xs">
        {/* Global Error Banner */}
        {unpublishError && (
          <div className="p-3.5 rounded-xl text-xs font-semibold bg-rose-500/10 border border-rose-500/20 text-rose-600 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{unpublishError}</span>
          </div>
        )}

        {/* Confirmation Warning Box */}
        <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 space-y-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Konfirmasi Unpublish</span>
          </div>
          <p className="text-xs text-[var(--ink)] font-medium leading-relaxed">
            Anda yakin ingin membatalkan publikasi situs{" "}
            <strong>&quot;{siteTitle}&quot;</strong>?
          </p>
          <div className="p-2.5 bg-[var(--surface)] rounded-xl border border-amber-500/30 text-xs font-mono font-bold text-[var(--ink)] truncate">
            URL Publik: https://instan.page/{slug}
          </div>
        </div>

        <p className="text-xs text-[var(--muted)] leading-relaxed font-normal">
          Setelah dipublikasikan dibatalkan, halaman publik situs Anda tidak akan dapat diakses lagi
          oleh pengunjung internet (akan menampilkan pesan{" "}
          <em>404 Not Found</em>). Data draft Anda tetap aman dan dapat dipublikasikan kembali kapan
          saja.
        </p>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
          <button
            type="button"
            onClick={onClose}
            disabled={isUnpublishing}
            className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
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
    </Modal>
  );
}
