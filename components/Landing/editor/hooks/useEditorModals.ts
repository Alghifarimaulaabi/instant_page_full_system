"use client";

import { useState } from "react";

interface UseEditorModalsParams {
  siteId: string;
  initialSlug: string;
}

export function useEditorModals({ siteId, initialSlug }: UseEditorModalsParams) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showUnpublishModal, setShowUnpublishModal] = useState(false);
  const [currentSlug, setCurrentSlug] = useState(initialSlug);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const handleDeleteSite = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/sites/${siteId}`, { method: "DELETE" });
      const json = await res.json();
      if (res.ok && json.success) {
        window.location.href = "/dashboard";
      } else {
        alert(json.error?.message || "Gagal menghapus situs");
        setIsDeleting(false);
      }
    } catch (err) {
      alert("Error koneksi jaringan saat menghapus situs");
      setIsDeleting(false);
    }
  };

  return {
    showDeleteModal,
    setShowDeleteModal,
    isDeleting,
    showPublishModal,
    setShowPublishModal,
    showUnpublishModal,
    setShowUnpublishModal,
    currentSlug,
    setCurrentSlug,
    mobileMoreOpen,
    setMobileMoreOpen,
    handleDeleteSite,
  };
}
