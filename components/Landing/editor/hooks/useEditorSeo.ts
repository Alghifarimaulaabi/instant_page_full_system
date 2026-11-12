"use client";

import { useState } from "react";
import type { SeoDataState } from "../types";

interface UseEditorSeoParams {
  siteId: string;
  initialSeoTitle?: string | null;
  initialSeoDescription?: string | null;
  initialSeoKeywords?: string | null;
  initialSeoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  onSaveCompleted?: (updatedSite: Record<string, unknown>) => void;
}

export function useEditorSeo({
  siteId,
  initialSeoTitle,
  initialSeoDescription,
  initialSeoKeywords,
  initialSeoOgImage,
  socialWhatsapp,
  socialInstagram,
  onSaveCompleted,
}: UseEditorSeoParams) {
  const [seoData, setSeoData] = useState<SeoDataState>({
    seoTitle: initialSeoTitle || "",
    seoDescription: initialSeoDescription || "",
    seoKeywords: initialSeoKeywords || "",
    seoOgImage: initialSeoOgImage || "",
    socialWhatsapp: socialWhatsapp || "",
    socialInstagram: socialInstagram || "",
  });

  const [showSeoModal, setShowSeoModal] = useState(false);
  const [seoBannerDismissed, setSeoBannerDismissed] = useState(false);

  const isSeoIncomplete = !seoData.seoTitle || !seoData.seoDescription;

  const handleSeoSaved = async () => {
    try {
      const res = await fetch(`/api/sites/${siteId}`);
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        setSeoData({
          seoTitle: d.seoTitle || "",
          seoDescription: d.seoDescription || "",
          seoKeywords: d.seoKeywords || "",
          seoOgImage: d.seoOgImage || "",
          socialWhatsapp: d.socialWhatsapp || "",
          socialInstagram: d.socialInstagram || "",
        });
        if (onSaveCompleted) onSaveCompleted(d);
      }
    } catch (err) {
      console.error("Failed to re-fetch site data after SEO update:", err);
    }
  };

  return {
    seoData,
    setSeoData,
    showSeoModal,
    setShowSeoModal,
    seoBannerDismissed,
    setSeoBannerDismissed,
    isSeoIncomplete,
    handleSeoSaved,
  };
}
