"use client";

import React from "react";
import {
  Check,
  Save,
  Trash2,
  AlertOctagon,
  Globe,
  Loader2,
  Search,
  Share2,
} from "lucide-react";
import type { SaveStatus } from "../types";

interface EditorMobileMenuProps {
  open: boolean;
  status: string;
  saveStatus: SaveStatus;
  isSeoIncomplete: boolean;
  hasSocialConfigured?: boolean;
  onClose: () => void;
  onManualSave: () => void;
  onOpenPublishModal: () => void;
  onOpenUnpublishModal: () => void;
  onOpenSeoModal: () => void;
  onOpenSocialModal?: () => void;
  onOpenDeleteModal: () => void;
}

export function EditorMobileMenu({
  open,
  status,
  saveStatus,
  isSeoIncomplete,
  hasSocialConfigured = false,
  onClose,
  onManualSave,
  onOpenPublishModal,
  onOpenUnpublishModal,
  onOpenSeoModal,
  onOpenSocialModal,
  onOpenDeleteModal,
}: EditorMobileMenuProps) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-[90] sm:hidden backdrop-blur-xs animate-in fade-in duration-150"
        onClick={onClose}
      />

      {/* Menu Dropdown Card */}
      <div className="fixed top-13 right-3 z-[95] sm:hidden w-[280px] bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-2 space-y-1 animate-in zoom-in-95 duration-150">
        <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Menu Editor
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              status === "published"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            {status === "published" ? "LIVE" : "DRAFT"}
          </span>
        </div>

        {/* Simpan Perubahan Button */}
        <button
          type="button"
          onClick={() => {
            onManualSave();
            onClose();
          }}
          disabled={saveStatus === "saving"}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer disabled:opacity-50"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
            {saveStatus === "saving" ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
            ) : saveStatus === "saved" ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Save className="w-4 h-4 text-emerald-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-xs text-slate-800">Simpan Perubahan</div>
            <div className="text-[10px] text-slate-500 font-normal truncate">
              {saveStatus === "saving"
                ? "Menyimpan ke database..."
                : saveStatus === "saved"
                ? "Semua perubahan tersimpan"
                : "Simpan draft halaman ini"}
            </div>
          </div>
        </button>

        {/* Publish / Republish Button */}
        <button
          type="button"
          onClick={() => {
            onOpenPublishModal();
            onClose();
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
            <Globe className="w-4 h-4 text-sky-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-xs text-slate-800">
              {status === "published" ? "Perbarui Publikasi" : "Publikasikan Halaman"}
            </div>
            <div className="text-[10px] text-slate-500 font-normal truncate">
              {status === "published" ? "Update situs live publik" : "Online-kan landing page Anda"}
            </div>
          </div>
        </button>

        <div className="my-1 border-t border-slate-100" />

        {/* Media Sosial (WA & IG) */}
        {onOpenSocialModal && (
          <button
            type="button"
            onClick={() => {
              onOpenSocialModal();
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer"
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border relative ${
                hasSocialConfigured
                  ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                  : "bg-slate-50 text-slate-600 border-slate-200"
              }`}
            >
              <Share2 className="w-4 h-4" />
              {hasSocialConfigured && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-xs text-slate-800">
                Media Sosial (WA &amp; IG)
              </div>
              <div className="text-[10px] text-slate-500 font-normal">
                {hasSocialConfigured ? "Sudah terhubung" : "Atur link WhatsApp & IG"}
              </div>
            </div>
            {hasSocialConfigured && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-md">
                Aktif
              </span>
            )}
          </button>
        )}

        {/* Pengaturan SEO */}
        <button
          type="button"
          onClick={() => {
            onOpenSeoModal();
            onClose();
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100 relative">
            <Search className="w-4 h-4 text-amber-600" />
            {isSeoIncomplete && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-500 rounded-full" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-xs text-slate-800">Pengaturan SEO</div>
            <div className="text-[10px] text-slate-500 font-normal">
              {isSeoIncomplete ? "Belum lengkap" : "Siap mesin pencari"}
            </div>
          </div>
          {isSeoIncomplete && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded-md">
              Perlu diisi
            </span>
          )}
        </button>

        {/* Unpublish (if Live) */}
        {status === "published" && (
          <button
            type="button"
            onClick={() => {
              onOpenUnpublishModal();
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-amber-50/60 active:bg-amber-100/60 transition text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
              <AlertOctagon className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-xs text-amber-800">Batalkan Publikasi</div>
              <div className="text-[10px] text-amber-600/80 font-normal">Jadikan draft kembali</div>
            </div>
          </button>
        )}

        {/* Hapus Landing Page */}
        <button
          type="button"
          onClick={() => {
            onOpenDeleteModal();
            onClose();
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-rose-50 active:bg-rose-100 transition text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100">
            <Trash2 className="w-4 h-4 text-rose-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-xs text-rose-700">Hapus Halaman</div>
            <div className="text-[10px] text-rose-500/80 font-normal">Hapus draft secara permanen</div>
          </div>
        </button>
      </div>
    </>
  );
}

export default EditorMobileMenu;
