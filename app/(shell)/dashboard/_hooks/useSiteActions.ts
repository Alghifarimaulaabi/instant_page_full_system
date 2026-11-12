"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Site } from "../_types";

interface UseSiteActionsProps {
  fetchSites: () => Promise<void>;
  showToast: (msg: string) => void;
}

export function useSiteActions({ fetchSites, showToast }: UseSiteActionsProps) {
  const router = useRouter();
  const t = useTranslations("Dashboard.toasts");

  // Modal states
  const [siteToPublish, setSiteToPublish] = useState<Site | null>(null);
  const [siteToUnpublish, setSiteToUnpublish] = useState<Site | null>(null);
  const [siteToDelete, setSiteToDelete] = useState<Site | null>(null);
  const [siteToSettings, setSiteToSettings] = useState<Site | null>(null);
  const [siteToSocial, setSiteToSocial] = useState<Site | null>(null);
  const [siteToDuplicate, setSiteToDuplicate] = useState<Site | null>(null);
  const [siteToArchive, setSiteToArchive] = useState<Site | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Create form states
  const [newTitle, setNewTitle] = useState("");
  const [newBusinessType, setNewBusinessType] = useState("klinik-gigi");
  const [newLayout, setNewLayout] = useState("classic");
  const [newTheme, setNewTheme] = useState("forest");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Action loading state
  const [actionLoading, setActionLoading] = useState(false);

  const handleCreateSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError(null);
    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          businessTypeId: newBusinessType,
          layoutId: newLayout,
          themeId: newTheme,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsCreateModalOpen(false);
        setNewTitle("");
        fetchSites();
        showToast(t("siteCreated"));
        router.push(`/editor/${data.data.id}`);
      } else {
        setCreateError(data.error?.message || t("siteCreateFailed"));
      }
    } catch (err) {
      console.error(err);
      setCreateError(t("siteCreateConnectionError"));
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteSite = async () => {
    if (!siteToDelete) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToDelete(null);
        fetchSites();
        showToast(t("siteDeleted"));
      } else {
        showToast(data.error?.message || t("siteDeleteFailed"));
      }
    } catch (err) {
      console.error(err);
      showToast(t("siteDeleteNetworkError"));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDuplicateSite = async () => {
    if (!siteToDuplicate) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToDuplicate.id}/duplicate`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToDuplicate(null);
        fetchSites();
        showToast(t("siteDuplicated"));
      } else {
        showToast(data.error?.message || t("siteDuplicateFailed"));
      }
    } catch (err) {
      console.error(err);
      showToast(t("siteDuplicateConnectionError"));
    } finally {
      setActionLoading(false);
    }
  };

  const handleArchiveSite = async () => {
    if (!siteToArchive) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToArchive.id}/archive`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToArchive(null);
        fetchSites();
        showToast(t("siteArchived"));
      } else {
        showToast(data.error?.message || t("siteArchiveFailed"));
      }
    } catch (err) {
      console.error(err);
      showToast(t("siteArchiveNetworkError"));
    } finally {
      setActionLoading(false);
    }
  };

  return {
    // Modal states
    siteToPublish, setSiteToPublish,
    siteToUnpublish, setSiteToUnpublish,
    siteToDelete, setSiteToDelete,
    siteToSettings, setSiteToSettings,
    siteToSocial, setSiteToSocial,
    siteToDuplicate, setSiteToDuplicate,
    siteToArchive, setSiteToArchive,
    isCreateModalOpen, setIsCreateModalOpen,
    // Create form
    newTitle, setNewTitle,
    newBusinessType, setNewBusinessType,
    newLayout, setNewLayout,
    newTheme, setNewTheme,
    creating,
    createError,
    actionLoading,
    // Handlers
    handleCreateSite,
    handleDeleteSite,
    handleDuplicateSite,
    handleArchiveSite,
  };
}
