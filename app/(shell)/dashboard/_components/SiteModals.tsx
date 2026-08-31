"use client";

import React from "react";
import { AlertTriangle, Copy, Archive, Loader2, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Modal from "@/components/ui/Modal";
import PublishModal from "@/components/Landing/editor/PublishModal";
import UnpublishModal from "@/components/Landing/editor/UnpublishModal";
import SiteSettingsModal from "@/components/Landing/editor/SiteSettingsModal";
import CreateSiteWizardModal from "./CreateSiteWizardModal";
import { Site } from "../_types";

interface SiteModalsProps {
  // Create modal
  isCreateModalOpen: boolean;
  onCloseCreate: () => void;
  newTitle: string;
  newBusinessType: string;
  newLayout: string;
  onNewTitleChange: (val: string) => void;
  onNewBusinessTypeChange: (val: string) => void;
  onNewLayoutChange: (val: string) => void;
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

  // Archive modal
  siteToArchive?: Site | null;
  onCloseArchive?: () => void;
  onConfirmArchive?: () => void;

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
  isCreateModalOpen, onCloseCreate, newTitle, newBusinessType, newLayout,
  onNewTitleChange, onNewBusinessTypeChange, onNewLayoutChange, creating, createError, onCreateSubmit,
  siteToDelete, onCloseDelete, onConfirmDelete, actionLoading,
  siteToDuplicate, onCloseDuplicate, onConfirmDuplicate,
  siteToArchive, onCloseArchive, onConfirmArchive,
  siteToPublish, onClosePublish, onPublished,
  siteToUnpublish, onCloseUnpublish, onUnpublished,
  siteToSettings, onCloseSettings, onSettingsSaved,
}: SiteModalsProps) {
  const t = useTranslations("Dashboard.modals");

  return (
    <>
      {/* ── MULTI-STEP CREATION WIZARD MODAL ── */}
      <CreateSiteWizardModal
        isOpen={isCreateModalOpen}
        onClose={onCloseCreate}
        initialBusinessType={newBusinessType || "klinik-hewan"}
        initialLayoutId={newLayout || "petcare"}
        onSuccess={onSettingsSaved}
      />

      {/* MODAL: DELETE SITE */}
      <Modal
        isOpen={!!siteToDelete}
        onClose={onCloseDelete}
        title={t("deleteTitle")}
        description={t("deleteDesc", { title: siteToDelete?.title ?? "" })}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 rounded-xl text-rose-800 dark:text-rose-300 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
            <span>Tindakan ini permanen. Seluruh konten, media, dan riwayat leads situs ini akan dihapus.</span>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
            <button
              type="button"
              onClick={onCloseDelete}
              className="px-4 py-2 border border-slate-300 dark:border-[var(--line)] text-slate-800 dark:text-[var(--ink)] bg-slate-100 hover:bg-slate-200 dark:bg-[var(--surface)] dark:hover:bg-[var(--surface-soft)] rounded-xl font-bold shrink-0 transition cursor-pointer"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={onConfirmDelete}
              disabled={actionLoading}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition disabled:opacity-50"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
              <span>{actionLoading ? t("deleting") : t("deleteConfirm")}</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL: DUPLICATE SITE */}
      <Modal
        isOpen={!!siteToDuplicate}
        onClose={onCloseDuplicate}
        title={t("duplicateTitle")}
        description={t("duplicateDesc", { title: siteToDuplicate?.title ?? "" })}
      >
        <div className="space-y-4 text-xs">
          <p className="text-[var(--muted)] leading-relaxed">
            Salinan baru akan dibuat sebagai draft dengan seluruh susunan blok, copywriting, dan tema yang sama.
          </p>
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
            <button
              type="button"
              onClick={onCloseDuplicate}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={onConfirmDuplicate}
              disabled={actionLoading}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition disabled:opacity-50"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{t("duplicateConfirm")}</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL: ARCHIVE SITE */}
      {siteToArchive && (
        <Modal
          isOpen={!!siteToArchive}
          onClose={onCloseArchive || (() => {})}
          title="Arsipkan Landing Page?"
          description={`Apakah Anda yakin ingin mengarsipkan situs "${siteToArchive.title}"?`}
        >
          <div className="space-y-4 text-xs">
            <p className="text-[var(--muted)] leading-relaxed">
              Situs yang diarsipkan tidak akan tampil di publik dan statusnya menjadi nonaktif. Anda dapat mengaktifkannya kembali kapan saja.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
              <button
                type="button"
                onClick={onCloseArchive}
                className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={onConfirmArchive}
                disabled={actionLoading}
                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition disabled:opacity-50"
              >
                {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Archive className="w-3.5 h-3.5" />}
                <span>Arsipkan Sekarang</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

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
