"use client";

import React from "react";
import { AlertCircle, AlertTriangle, Copy, Loader2, Plus, Trash2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import PublishModal from "@/components/Landing/editor/PublishModal";
import UnpublishModal from "@/components/Landing/editor/UnpublishModal";
import SiteSettingsModal from "@/components/Landing/editor/SiteSettingsModal";
import { Site } from "../_types";

interface SiteModalsProps {
  // Create modal
  isCreateModalOpen: boolean;
  onCloseCreate: () => void;
  newTitle: string;
  newBusinessType: string;
  onNewTitleChange: (val: string) => void;
  onNewBusinessTypeChange: (val: string) => void;
  creating: boolean;
  createError: string | null;
  onCreateSubmit: (e: React.FormEvent) => void;

  // Delete modal
  siteToDelete: Site | null;
  onCloseDelete: () => void;
  onConfirmDelete: () => void;
  actionLoading: boolean;

  // Duplicate modal
  siteToDuplicate: Site | null;
  onCloseDuplicate: () => void;
  onConfirmDuplicate: () => void;

  // Publish modal
  siteToPublish: Site | null;
  onClosePublish: () => void;
  onPublished: () => void;

  // Unpublish modal
  siteToUnpublish: Site | null;
  onCloseUnpublish: () => void;
  onUnpublished: () => void;

  // Settings/SEO modal
  siteToSettings: Site | null;
  onCloseSettings: () => void;
  onSettingsSaved: () => void;
}

export default function SiteModals({
  isCreateModalOpen, onCloseCreate, newTitle, newBusinessType,
  onNewTitleChange, onNewBusinessTypeChange, creating, createError, onCreateSubmit,
  siteToDelete, onCloseDelete, onConfirmDelete, actionLoading,
  siteToDuplicate, onCloseDuplicate, onConfirmDuplicate,
  siteToPublish, onClosePublish, onPublished,
  siteToUnpublish, onCloseUnpublish, onUnpublished,
  siteToSettings, onCloseSettings, onSettingsSaved,
}: SiteModalsProps) {
  return (
    <>
      {/* MODAL: CREATE NEW SITE */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={onCloseCreate}
        title="Buat Landing Page Baru"
        description="Pilih judul dan tipe bisnis untuk menginisialisasi draft situs."
      >
        <form onSubmit={onCreateSubmit} className="space-y-4 text-xs">
          {createError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Judul Landing Page</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => onNewTitleChange(e.target.value)}
              required
              placeholder="Contoh: Klinik Gigi Permata"
              className="w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Tipe Bisnis</label>
            <select
              value={newBusinessType}
              onChange={(e) => onNewBusinessTypeChange(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden cursor-pointer"
            >
              <option value="klinik-gigi">Klinik Gigi & Kesehatan</option>
              <option value="kuliner">Restoran & Kuliner</option>
              <option value="fashion">Fashion & Boutique</option>
              <option value="jasa">Jasa & Konsultan</option>
              <option value="klinik-hewan">Klinik Hewan & Pet Care</option>
              <option value="ebook">Ebook & Produk Digital</option>
              <option value="webinar">Webinar & Online Class</option>
              <option value="event">Tiket Event & Festival</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={onCloseCreate}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={creating || !newTitle}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
            >
              {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
              <span>Buat & Buka Editor</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL: DELETE SITE */}
      <Modal
        isOpen={!!siteToDelete}
        onClose={onCloseDelete}
        title="Hapus Landing Page?"
        description={`Anda yakin ingin menghapus situs "${siteToDelete?.title}" secara permanen?`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Tindakan ini tidak dapat dibatalkan. Semua data & prospek situs ini akan dihapus.</span>
          </div>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              onClick={onCloseDelete}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              onClick={onConfirmDelete}
              disabled={actionLoading}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
              <span>Ya, Hapus Situs</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL: DUPLICATE SITE */}
      <Modal
        isOpen={!!siteToDuplicate}
        onClose={onCloseDuplicate}
        title="Duplikat Landing Page"
        description={`Buat salinan baru dari "${siteToDuplicate?.title}".`}
      >
        <div className="space-y-4 text-xs">
          <p className="text-[var(--muted)]">
            Salinan baru akan dibuat sebagai draft dengan layout dan pengaturan yang sama.
          </p>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              onClick={onCloseDuplicate}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              onClick={onConfirmDuplicate}
              disabled={actionLoading}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Duplikat Sekarang</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* PUBLISH MODAL */}
      {siteToPublish && (
        <PublishModal
          siteId={siteToPublish.id}
          siteTitle={siteToPublish.title}
          currentSlug={siteToPublish.slug}
          open={!!siteToPublish}
          onClose={onClosePublish}
          onPublished={onPublished}
        />
      )}

      {/* UNPUBLISH MODAL */}
      {siteToUnpublish && (
        <UnpublishModal
          siteId={siteToUnpublish.id}
          siteTitle={siteToUnpublish.title}
          slug={siteToUnpublish.slug}
          open={!!siteToUnpublish}
          onClose={onCloseUnpublish}
          onUnpublished={onUnpublished}
        />
      )}

      {/* SITE SETTINGS SEO MODAL */}
      {siteToSettings && (
        <SiteSettingsModal
          site={siteToSettings}
          open={!!siteToSettings}
          onClose={onCloseSettings}
          onSaved={onSettingsSaved}
        />
      )}
    </>
  );
}
