"use client";

import React from "react";
import { AlertCircle, AlertTriangle, Copy, Loader2, Plus, Trash2 } from "lucide-react";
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
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Tindakan ini tidak dapat dibatalkan. Semua data &amp; prospek situs ini akan dihapus.</span>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
            <button
              type="button"
              onClick={onCloseDelete}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={onConfirmDelete}
              disabled={actionLoading}
              className="px-5 py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition"
              style={{ backgroundColor: "#e11d48", color: "#ffffff" }}
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: "#ffffff" }} /> : <Trash2 className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />}
              <span className="font-bold" style={{ color: "#ffffff" }}>{actionLoading ? t("deleting") : t("deleteConfirm")}</span>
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
          <p className="text-[var(--muted)]">
            Salinan baru akan dibuat sebagai draft dengan layout dan pengaturan yang sama.
          </p>
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
            <button
              type="button"
              onClick={onCloseDuplicate}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={onConfirmDuplicate}
              disabled={actionLoading}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{t("duplicateConfirm")}</span>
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
