"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, Trash2, Loader2 } from "lucide-react";
import Modal from "@/components/ui/Modal";

interface EditorDeleteModalProps {
  isOpen: boolean;
  isDeleting: boolean;
  title: string;
  onClose: () => void;
  onConfirmDelete: () => void;
}

export function EditorDeleteModal({
  isOpen,
  isDeleting,
  title,
  onClose,
  onConfirmDelete,
}: EditorDeleteModalProps) {
  const t = useTranslations("Dashboard.editorModals.delete");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("title")}
      description={t("description", { title })}
    >
      <div className="space-y-4 text-xs">
        <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 font-semibold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>
            {t("warning")}
          </span>
        </div>
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
          >
            {t("cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirmDelete}
            disabled={isDeleting}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                <span>{t("deleting")}</span>
              </>
            ) : (
              <>
                <Trash2 className="w-3.5 h-3.5 text-white" />
                <span>{t("confirmBtn")}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default EditorDeleteModal;
