"use client";

import React from "react";
import {
  Pencil,
  Check,
  AlertCircle,
  Save,
  Trash2,
  AlertOctagon,
  Globe,
  ArrowLeft,
  Loader2,
  Search,
  Share2,
  MoreHorizontal,
} from "lucide-react";
import type { SaveStatus } from "../types";

interface EditorHeaderProps {
  title: string;
  status: string;
  saveStatus: SaveStatus;
  isSeoIncomplete: boolean;
  hasSocialConfigured?: boolean;
  onTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onManualSave: () => void;
  onOpenSeoModal: () => void;
  onOpenSocialModal?: () => void;
  onOpenDeleteModal: () => void;
  onOpenPublishModal: () => void;
  onOpenUnpublishModal: () => void;
  onToggleMobileMore: () => void;
}

export function EditorHeader({
  title,
  status,
  saveStatus,
  isSeoIncomplete,
  hasSocialConfigured = false,
  onTitleChange,
  onManualSave,
  onOpenSeoModal,
  onOpenSocialModal,
  onOpenDeleteModal,
  onOpenPublishModal,
  onOpenUnpublishModal,
  onToggleMobileMore,
}: EditorHeaderProps) {
  return (
    <header className="relative px-3 sm:px-5 bg-white border-b border-slate-200 flex items-center justify-between z-30 shrink-0 h-13 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* ── Left: Back · Title · Badge · Save Status ── */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {/* Back button */}
        <a
          href="/dashboard"
          className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100/70 hover:bg-slate-100 border border-slate-200/80 transition-all duration-150 shrink-0 shadow-2xs"
          title="Kembali ke Dashboard"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-800 transition-transform duration-150 group-hover:-translate-x-0.5" />
          <span className="hidden sm:inline">Dashboard</span>
        </a>

        <div className="w-px h-4 sm:h-5 bg-slate-200 shrink-0" />

        {/* Editable title + status */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="relative group flex items-center min-w-0">
            <input
              type="text"
              value={title}
              onChange={onTitleChange}
              placeholder="Judul Situs..."
              className="font-bold text-xs sm:text-sm bg-transparent text-slate-900 placeholder:text-slate-400 border border-transparent hover:border-slate-200 focus:border-emerald-500/70 focus:bg-slate-50/50 rounded-md px-2 py-1 transition-all duration-150 max-w-32 sm:max-w-64 truncate outline-none"
            />
            <Pencil className="w-3.5 h-3.5 ml-1 text-slate-400 opacity-50 group-hover:opacity-100 transition-opacity shrink-0 pointer-events-none" />
          </div>

          <span
            className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
              status === "published"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                : "bg-amber-50 text-amber-700 border border-amber-200/80"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status === "published" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"
              }`}
            />
            {status === "published" ? "Live" : "Draft"}
          </span>

          {/* Compact Autosave Status */}
          <div className="shrink-0 pl-0.5">
            {saveStatus === "saving" && (
              <span className="text-amber-600 flex items-center gap-1.5 text-xs font-medium animate-pulse">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span className="hidden md:inline">Menyimpan...</span>
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="text-emerald-600 flex items-center gap-1.5 text-xs font-semibold">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="hidden md:inline">Tersimpan</span>
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-rose-600 flex items-center gap-1.5 text-xs font-semibold">
                <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                <span>Gagal</span>
              </span>
            )}
            {saveStatus === "idle" && (
              <span className="text-slate-400 flex items-center gap-1.5 text-xs font-medium">
                <Save className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden md:inline">Auto-Draft</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Right: Action buttons (desktop only) ── */}
      <div className="hidden sm:flex items-center gap-1.5 sm:gap-2">
        {/* Social Media Button */}
        {onOpenSocialModal && (
          <button
            type="button"
            onClick={onOpenSocialModal}
            className={`relative group flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer shadow-2xs ${
              hasSocialConfigured
                ? "text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200/90"
                : "text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
            title={
              hasSocialConfigured
                ? "WhatsApp & Instagram sudah terhubung — klik untuk ubah"
                : "Hubungkan WhatsApp & Instagram"
            }
          >
            <Share2
              className={`w-3.5 h-3.5 ${
                hasSocialConfigured
                  ? "text-emerald-600"
                  : "text-slate-500 group-hover:text-slate-700"
              }`}
            />
            <span>Media Sosial</span>
            {hasSocialConfigured && (
              <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
            )}
          </button>
        )}

        {/* SEO Settings Button */}
        <button
          onClick={onOpenSeoModal}
          className={`relative group flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer shadow-2xs ${
            isSeoIncomplete
              ? "text-amber-700 bg-amber-50 hover:bg-amber-100/80 border border-amber-300/80"
              : "text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80"
          }`}
          title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial"}
        >
          <Search
            className={`w-3.5 h-3.5 ${
              isSeoIncomplete ? "text-amber-600" : "text-slate-500 group-hover:text-slate-700"
            }`}
          />
          <span>SEO</span>
          {isSeoIncomplete && (
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse shrink-0" />
          )}
        </button>

        {/* Hapus Button */}
        <button
          onClick={onOpenDeleteModal}
          className="group flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50/80 border border-slate-200 hover:border-rose-200 transition-all duration-150 cursor-pointer shadow-2xs"
          title="Hapus draft situs ini"
        >
          <Trash2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-500 transition-colors" />
          <span className="hidden sm:inline">Hapus</span>
        </button>

        {/* Vertical divider */}
        <div className="w-px h-4 sm:h-5 bg-slate-200/80 mx-0.5" />

        {/* Unpublish Button (when published) */}
        {status === "published" && (
          <button
            onClick={onOpenUnpublishModal}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all duration-150 cursor-pointer shadow-2xs"
            title="Batalkan publikasi situs ini"
          >
            <AlertOctagon className="w-3.5 h-3.5 text-amber-500" />
            <span>Unpublish</span>
          </button>
        )}

        {/* Publish / Republish Button */}
        <button
          onClick={onOpenPublishModal}
          className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer shadow-2xs ${
            status === "published"
              ? "text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200"
              : "text-white bg-sky-600 hover:bg-sky-500 border border-sky-600 shadow-xs"
          }`}
          title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
        >
          <Globe className={`w-3.5 h-3.5 ${status === "published" ? "text-sky-600" : "text-sky-100"}`} />
          <span>{status === "published" ? "Republish" : "Publish"}</span>
        </button>

        {/* Primary CTA: Simpan */}
        <button
          onClick={onManualSave}
          disabled={saveStatus === "saving"}
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-xs shadow-xs border border-emerald-500 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {saveStatus === "saving" ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
          ) : (
            <Save className="w-3.5 h-3.5 text-white" />
          )}
          <span>Simpan</span>
        </button>
      </div>

      {/* ── Right: Mobile compact actions (visible only <sm) ── */}
      <div className="flex sm:hidden items-center gap-2">
        {/* Save status indicator icon */}
        <div className="shrink-0">
          {saveStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin text-amber-500" />}
          {saveStatus === "saved" && <Check className="w-4 h-4 text-emerald-500" />}
          {saveStatus === "error" && <AlertCircle className="w-4 h-4 text-rose-500" />}
        </div>

        {/* Mobile Kebab / More button */}
        <button
          type="button"
          onClick={onToggleMobileMore}
          className="relative flex items-center justify-center w-8 h-8 rounded-xl text-slate-700 bg-white hover:bg-slate-50 active:scale-95 border border-slate-200 shadow-2xs transition-all cursor-pointer"
          title="Menu opsi halaman"
        >
          <MoreHorizontal className="w-4 h-4" />
          {isSeoIncomplete && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-500 border-2 border-white rounded-full" />
          )}
        </button>
      </div>
    </header>
  );
}

export default EditorHeader;
