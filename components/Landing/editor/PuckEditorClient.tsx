"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Puck } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import "@puckeditor/core/dist/index.css";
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
  X,
} from "lucide-react";
import { config } from "@/lib/puck/config";
import PublishModal from "./PublishModal";
import UnpublishModal from "./UnpublishModal";
import SiteSettingsModal from "./SiteSettingsModal";

interface PuckEditorClientProps {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  status: string;
  slug: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  onSaveCompleted?: (updatedSite: any) => void;
}

export default function PuckEditorClient({
  siteId,
  initialTitle,
  initialData,
  status: initialStatus,
  slug,
  seoTitle: initialSeoTitle,
  seoDescription: initialSeoDescription,
  seoKeywords: initialSeoKeywords,
  seoOgImage: initialSeoOgImage,
  socialWhatsapp: initialSocialWhatsapp,
  socialInstagram: initialSocialInstagram,
  onSaveCompleted,
}: PuckEditorClientProps) {
  const [title, setTitle] = useState(initialTitle);
  const [data, setData] = useState<Data>(
    initialData && (initialData as any).content
      ? initialData
      : { content: [], root: { props: { title: initialTitle } } }
  );
  const [status, setStatus] = useState(initialStatus || "draft");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // SEO state — synced from props and updated after saving in modal
  const [seoData, setSeoData] = useState({
    seoTitle: initialSeoTitle || "",
    seoDescription: initialSeoDescription || "",
    seoKeywords: initialSeoKeywords || "",
    seoOgImage: initialSeoOgImage || "",
    socialWhatsapp: initialSocialWhatsapp || "",
    socialInstagram: initialSocialInstagram || "",
  });
  const [showSeoModal, setShowSeoModal] = useState(false);
  const [seoBannerDismissed, setSeoBannerDismissed] = useState(false);

  // Show SEO warning banner if SEO is incomplete and banner not dismissed
  const isSeoIncomplete = !seoData.seoTitle || !seoData.seoDescription;

  // Modals for preventing misclicks
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showUnpublishModal, setShowUnpublishModal] = useState(false);
  const [currentSlug, setCurrentSlug] = useState(slug);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRenderRef = useRef(true);

  // Enforce light mode in Puck Editor so dark mode doesn't affect website template, fonts, buttons, or canvas
  useEffect(() => {
    const prevTheme = document.documentElement.getAttribute("data-theme");
    const hadDarkClass = document.documentElement.classList.contains("dark");

    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.classList.remove("dark");

    return () => {
      if (prevTheme) {
        document.documentElement.setAttribute("data-theme", prevTheme);
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      if (hadDarkClass) {
        document.documentElement.classList.add("dark");
      }
    };
  }, []);

  // Inject template CSS stylesheets dynamically
  useEffect(() => {
    const cssFiles = ["/themes/petcare-theme.css", "/themes/vetcare-theme.css"];
    const addedLinks: HTMLLinkElement[] = [];
    cssFiles.forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
        addedLinks.push(link);
      }
    });
    return () => {
      addedLinks.forEach((link) => link.remove());
    };
  }, []);

  const saveToDatabase = useCallback(
    async (currentData: Data, currentTitle: string, extraData?: Record<string, any>) => {
      setSaveStatus("saving");
      setErrorMessage(null);

      try {
        const res = await fetch(`/api/sites/${siteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: currentTitle,
            draftData: currentData,
            ...extraData,
          }),
        });

        const json = await res.json();

        if (res.ok && json.success) {
          setSaveStatus("saved");
          if (json.data?.status) {
            setStatus(json.data.status);
          }
          if (onSaveCompleted) onSaveCompleted(json.data);
          setTimeout(() => {
            setSaveStatus((prev) => (prev === "saved" ? "idle" : prev));
          }, 2500);
          return true;
        } else {
          setSaveStatus("error");
          setErrorMessage(json.error?.message || "Gagal menyimpan ke database");
          return false;
        }
      } catch (err) {
        console.error("Autosave error:", err);
        setSaveStatus("error");
        setErrorMessage("Kesalahan jaringan saat menyimpan");
        return false;
      }
    },
    [siteId, onSaveCompleted]
  );

  const handlePuckChange = (newData: Data) => {
    setData(newData);

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveToDatabase(newData, title);
    }, 1000);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveToDatabase(data, newTitle);
    }, 1000);
  };

  const handleManualSave = () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveToDatabase(data, title);
  };

  // Delete site action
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


  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Integrated Single Top Navigation Header */}
      <header
        className="relative px-4 bg-[#0f1117] border-b border-white/[0.07] flex items-center justify-between z-30 shrink-0"
        style={{
          height: "52px",
          boxShadow: "0 1px 0 0 rgba(255,255,255,0.05), 0 4px 24px 0 rgba(0,0,0,0.4)",
        }}
      >
        {/* ── Left: Back · Dot · Title · Badge ── */}
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Back button */}
          <a
            href="/dashboard"
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-gray-500 hover:text-white hover:bg-white/8 border border-transparent hover:border-white/8 transition-all duration-150 shrink-0"
            title="Kembali ke Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </a>

          <div className="w-px h-5 bg-white/[0.08] shrink-0" />

          {/* Accent dot */}
          <div className="w-2 h-2 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.55)]" />

          {/* Editable title + status */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative group flex items-center min-w-0">
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Judul Situs..."
                className="font-semibold text-sm bg-transparent text-white placeholder:text-gray-600 border-b border-transparent hover:border-white/15 focus:border-emerald-500 focus:outline-none px-0.5 py-0.5 transition-all duration-150 max-w-36 sm:max-w-60 truncate"
              />
              <Pencil className="w-3 h-3 ml-1.5 text-gray-700 group-hover:text-gray-500 transition-colors shrink-0" />
            </div>

            <span
              className={`shrink-0 inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border ${
                status === "published"
                  ? "bg-emerald-500/[0.12] text-emerald-400 border-emerald-500/25"
                  : "bg-amber-500/[0.12] text-amber-400 border-amber-500/25"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${status === "published" ? "bg-emerald-400" : "bg-amber-400"}`} />
              {status === "published" ? "Live" : "Draft"}
            </span>
          </div>
        </div>

        {/* ── Center: Autosave pill ── */}
        <div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] min-w-36 justify-center transition-all duration-300">
            {saveStatus === "saving" && (
              <span className="text-amber-400 flex items-center gap-1.5">
                <Loader2 className="w-3 h-3 animate-spin" />
                Menyimpan...
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="text-emerald-400 flex items-center gap-1.5">
                <Check className="w-3 h-3" />
                Tersimpan
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-red-400 flex items-center gap-1.5">
                <AlertCircle className="w-3 h-3" />
                {errorMessage || "Gagal simpan"}
              </span>
            )}
            {saveStatus === "idle" && (
              <span className="text-gray-600 flex items-center gap-1.5">
                <Save className="w-3 h-3" />
                Auto-draft aktif
              </span>
            )}
          </div>
        </div>

        {/* ── Right: Action buttons ── */}
        <div className="flex items-center gap-1">

          {/* Utility group: SEO + Hapus */}
          <button
            onClick={() => setShowSeoModal(true)}
            className={`relative group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 cursor-pointer ${
              isSeoIncomplete
                ? "text-amber-400 bg-amber-500/10 hover:bg-amber-500/18 border border-amber-500/30"
                : "text-gray-500 hover:text-gray-200 hover:bg-white/6 border border-transparent hover:border-white/8"
            }`}
            title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial"}
          >
            <Search className="w-3.5 h-3.5" />
            <span>SEO</span>
            {isSeoIncomplete && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-400 rounded-full border border-[#0f1117] animate-pulse" />
            )}
          </button>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-gray-600 hover:text-red-400 hover:bg-red-500/8 border border-transparent hover:border-red-500/20 transition-all duration-150 cursor-pointer"
            title="Hapus draft situs ini"
          >
            <Trash2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Hapus</span>
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-white/[0.08] mx-0.5" />

          {/* Action: Unpublish Button (visible when published) */}
          {status === "published" && (
            <button
              onClick={() => setShowUnpublishModal(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-amber-400 bg-amber-500/8 hover:bg-amber-500/15 border border-amber-500/20 hover:border-amber-500/35 transition-all duration-150 cursor-pointer"
              title="Batalkan publikasi situs ini"
            >
              <AlertOctagon className="w-3.5 h-3.5" /> <span>Unpublish</span>
            </button>
          )}

          {/* Secondary Action: Publish Button (with confirmation modal) */}
          <button
            onClick={() => setShowPublishModal(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 cursor-pointer ${
              status === "published"
                ? "text-sky-400 bg-sky-500/8 hover:bg-sky-500/15 border border-sky-500/20 hover:border-sky-400/35"
                : "text-sky-300 bg-sky-600/12 hover:bg-sky-600/22 border border-sky-500/25 hover:border-sky-400/45"
            }`}
            title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
          >
            <Globe className="w-3.5 h-3.5" /> <span>{status === "published" ? "Republish" : "Publish"}</span>
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-white/[0.08] mx-0.5" />

          {/* PRIMARY CTA: Simpan */}
          <button
            onClick={handleManualSave}
            disabled={saveStatus === "saving"}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] text-white font-bold text-[11px] shadow-[0_0_0_1px_rgba(52,211,153,0.3),0_2px_12px_rgba(52,211,153,0.15)] hover:shadow-[0_0_0_1px_rgba(52,211,153,0.5),0_4px_20px_rgba(52,211,153,0.25)] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            {saveStatus === "saving" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>Simpan</span>
          </button>
        </div>
      </header>

      {/* SEO Warning Banner — visible when seoTitle or seoDescription is missing */}
      {isSeoIncomplete && !seoBannerDismissed && (
        <div className="flex items-center gap-2.5 px-4 py-2 bg-amber-950/50 border-b border-amber-500/[0.15] text-[11px] font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-400/80" />
          <span className="text-amber-400/80">
            <strong className="text-amber-300">SEO belum lengkap.</strong>{" "}
            {!seoData.seoTitle && !seoData.seoDescription
              ? "SEO Title dan Meta Description belum diisi."
              : !seoData.seoTitle
              ? "SEO Title belum diisi."
              : "Meta Description belum diisi."}{" "}
            Lengkapi agar halaman muncul optimal di Google.
          </span>
          <button
            onClick={() => setShowSeoModal(true)}
            className="ml-auto shrink-0 px-2.5 py-1 rounded-md bg-amber-500/15 hover:bg-amber-500/28 text-amber-300 text-[10px] font-bold border border-amber-500/25 hover:border-amber-400/45 transition-all cursor-pointer"
          >
            Isi Sekarang
          </button>
          <button
            onClick={() => setSeoBannerDismissed(true)}
            className="p-1 rounded-md hover:bg-white/5 text-amber-600/60 hover:text-amber-400 transition cursor-pointer"
            title="Tutup peringatan"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Puck Editor Area (Isolated from Dark Mode) */}
      <div className="flex-1 overflow-hidden relative puck-editor-wrapper" data-theme="light">
        <Puck
          config={config}
          data={data}
          onChange={handlePuckChange}
          renderHeader={() => <div className="hidden" />}
        />
      </div>

      {/* MODAL 1: Safety Confirmation Modal for Deleting Draft */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl font-bold">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Hapus Draft Situs Ini?</h3>
                <p className="text-xs text-gray-500">Tindakan ini permanen & tidak bisa dibatalkan</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-200">
              Apakah Anda yakin ingin menghapus situs <strong className="text-gray-900">"{title}"</strong>? Seluruh konten layout, gambar, dan media situs akan dihapus dari database.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteSite}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {isDeleting ? (
                  <>
                    <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                    Menghapus...
                  </>
                ) : (
                  "Ya, Hapus Permanen"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Confirmation Modal for Publishing Site */}
      <PublishModal
        siteId={siteId}
        siteTitle={title}
        currentSlug={currentSlug}
        open={showPublishModal}
        onClose={() => setShowPublishModal(false)}
        onPublished={(updated: { slug: string; status: string; publishedAt?: string }) => {
          setStatus(updated.status);
          setCurrentSlug(updated.slug);
          if (onSaveCompleted) onSaveCompleted(updated);
        }}
      />

      {/* MODAL 3: Confirmation Modal for Unpublishing Site */}
      <UnpublishModal
        siteId={siteId}
        siteTitle={title}
        slug={currentSlug}
        open={showUnpublishModal}
        onClose={() => setShowUnpublishModal(false)}
        onUnpublished={(updated: { id: string; slug: string; status: string }) => {
          setStatus("draft");
          if (onSaveCompleted) onSaveCompleted(updated);
        }}
      />
      {/* MODAL 4: SEO & Site Settings Modal */}
      {showSeoModal && (
        <SiteSettingsModal
          site={{
            id: siteId,
            title: title,
            slug: currentSlug,
            seoTitle: seoData.seoTitle || null,
            seoDescription: seoData.seoDescription || null,
            seoKeywords: seoData.seoKeywords || null,
            seoOgImage: seoData.seoOgImage || null,
            socialWhatsapp: seoData.socialWhatsapp || null,
            socialInstagram: seoData.socialInstagram || null,
          }}
          open={showSeoModal}
          onClose={() => setShowSeoModal(false)}
          onSaved={() => {
            // Re-fetch SEO data from server after saving
            fetch(`/api/sites/${siteId}`)
              .then((r) => r.json())
              .then((json) => {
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
              })
              .catch(() => {});
          }}
        />
      )}
    </div>
  );
}
