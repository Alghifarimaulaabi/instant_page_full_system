"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import type { Data } from "@puckeditor/core";
import PuckEditorClient from "@/components/Landing/editor/PuckEditorClient";
import type { ThemeOverridesInput } from "@/lib/puckeditor/theme-utils";

interface Site {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  themeOverrides?: ThemeOverridesInput | null;
  draftData: Data;
  updatedAt: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  noBranding?: boolean;
  showBrandingMark?: boolean;
}

export default function EditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { status } = useSession();
  const { id } = use(params);

  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Redirect if unauthenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Fetch site details from GET /api/sites/:id
  useEffect(() => {
    if (status === "loading") return;
    if (status === "unauthenticated") return;

    async function loadSite() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/sites/${id}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setSite(data.data);
        } else {
          setError(data.error?.message || "Gagal memuat situs");
        }
      } catch (err) {
        console.error("Fetch site error:", err);
        setError("Terjadi kesalahan jaringan saat memuat situs");
      } finally {
        setLoading(false);
      }
    }

    loadSite();
  }, [id, status]);

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-sm font-medium"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-muted)" }}
      >
        <div className="flex items-center gap-2">
          <span className="animate-spin inline-block w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full" />
          Memuat Editor Situs...
        </div>
      </div>
    );
  }

  if (error || !site) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 space-y-4 text-center"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-foreground)" }}
      >
        <div
          className="p-4 rounded-xl border max-w-md w-full"
          style={{
            backgroundColor: "rgba(210, 74, 67, 0.08)",
            borderColor: "var(--ip-error)",
            color: "var(--ip-error)",
          }}
        >
          {error || "Situs tidak ditemukan atau Anda tidak memiliki akses."}
        </div>
        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-lg font-semibold text-sm text-white shadow"
          style={{ backgroundColor: "var(--ip-primary)" }}
        >
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  const showBrandingMark =
    typeof site.showBrandingMark === "boolean"
      ? site.showBrandingMark
      : site.noBranding === true
      ? false
      : true;

  return (
    <PuckEditorClient
      siteId={site.id}
      initialTitle={site.title}
      initialData={site.draftData}
      status={site.status}
      slug={site.slug}
      layoutId={site.layoutId}
      themeOverrides={site.themeOverrides}
      seoTitle={site.seoTitle}
      seoDescription={site.seoDescription}
      seoKeywords={site.seoKeywords}
      seoOgImage={site.seoOgImage}
      socialWhatsapp={site.socialWhatsapp}
      socialInstagram={site.socialInstagram}
      showBrandingMark={showBrandingMark}
      onSaveCompleted={(updatedSite) => {
        setSite((prev) => (prev ? { ...prev, ...updatedSite } : prev));
      }}
    />
  );
}
