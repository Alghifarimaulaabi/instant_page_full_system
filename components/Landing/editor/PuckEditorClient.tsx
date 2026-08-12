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
    <div className="flex flex-col h-screen overflow-hidden bg-slate-900">
      {/* Integrated Single Top Navigation Header */}
      <header
        className="relative px-4 bg-[#0d1117] border-b border-slate-800 flex items-center justify-between z-30 shrink-0"
        style={{
          height: "52px",
          boxShadow: "0 1px 0 0 rgba(255,255,255,0.05), 0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        {/* ── Left: Back · Dot · Title · Badge ── */}
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Back button */}
          <a
            href="/dashboard"
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all duration-150 shrink-0"
            title="Kembali ke Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </a>

          <div className="w-px h-5 bg-slate-700/80 shrink-0" />

          {/* Accent dot */}
          <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />

          {/* Editable title + status */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative group flex items-center min-w-0">
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Judul Situs..."
                className="font-bold text-sm bg-transparent text-white placeholder:text-slate-500 border-b border-transparent hover:border-slate-600 focus:border-emerald-400 focus:outline-none px-0.5 py-0.5 transition-all duration-150 max-w-36 sm:max-w-60 truncate"
              />
              <Pencil className="w-3.5 h-3.5 ml-1.5 text-slate-400 group-hover:text-slate-200 transition-colors shrink-0" />
            </div>

            <span
              className={`shrink-0 inline-flex items-center gap-1.5 text-[10px] px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider border ${
                status === "published"
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : "bg-amber-500/20 text-amber-300 border-amber-500/40"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${status === "published" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
              {status === "published" ? "Live" : "Draft"}
            </span>
          </div>
        </div>

        {/* ── Center: Autosave pill ── */}
        <div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/90 shadow-inner justify-center transition-all duration-300">
            {saveStatus === "saving" && (
              <span className="text-amber-300 flex items-center gap-1.5 font-semibold">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                Menyimpan...
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="text-emerald-300 flex items-center gap-1.5 font-semibold">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Autosave Tersimpan
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-rose-300 flex items-center gap-1.5 font-semibold">
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                {errorMessage || "Gagal menyimpan"}
              </span>
            )}
            {saveStatus === "idle" && (
              <span className="text-slate-300 flex items-center gap-1.5 font-medium p-2">
                <Save className="w-3.5 h-3.5 text-slate-400" />
                Auto-draft aktif
              </span>
            )}
          </div>
        </div>

        {/* ── Right: Action buttons ── */}
        <div className="flex items-center gap-2">
          {/* SEO Settings Button */}
          <button
            onClick={() => setShowSeoModal(true)}
            className={`relative group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
              isSeoIncomplete
                ? "text-amber-200 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 shadow-xs"
                : "text-slate-200 bg-slate-800/80 hover:bg-slate-700 hover:text-white border border-slate-700"
            }`}
            title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial"}
          >
            <Search className={`w-3.5 h-3.5 ${isSeoIncomplete ? "text-amber-300" : "text-slate-400 group-hover:text-slate-200"}`} />
            <span className="text-white">SEO</span>
            {isSeoIncomplete && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-[#0d1117] shadow-[0_0_8px_rgba(251,191,36,0.9)] animate-pulse" />
            )}
          </button>

          {/* Hapus Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-rose-300 bg-slate-800/80 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-500/40 transition-all duration-150 cursor-pointer"
            title="Hapus draft situs ini"
          >
            <Trash2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-400" />
            <span className="hidden sm:inline text-white">Hapus</span>
          </button>

          {/* Vertical divider */}
          <div className="w-px h-5 bg-slate-700/80 mx-0.5" />

          {/* Unpublish Button (when published) */}
          {status === "published" && (
            <button
              onClick={() => setShowUnpublishModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 hover:border-amber-400/60 transition-all duration-150 cursor-pointer"
              title="Batalkan publikasi situs ini"
            >
              <AlertOctagon className="w-3.5 h-3.5 text-amber-400" />
              <span>Unpublish</span>
            </button>
          )}

          {/* Publish / Republish Button */}
          <button
            onClick={() => setShowPublishModal(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
              status === "published"
                ? "text-sky-300 bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 hover:border-sky-400/60"
                : "text-sky-200 bg-sky-600/30 hover:bg-sky-600/40 border border-sky-400/50 hover:border-sky-300/70"
            }`}
            title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>{status === "published" ? "Republish" : "Publish"}</span>
          </button>

          {/* Primary CTA: Simpan */}
          <button
            onClick={handleManualSave}
            disabled={saveStatus === "saving"}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-xs shadow-md border border-emerald-400/30 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saveStatus === "saving" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
            ) : (
              <Save className="w-3.5 h-3.5 text-white" />
            )}
            <span>Simpan</span>
          </button>
        </div>
      </header>

      {/* SEO Warning Banner — visible when seoTitle or seoDescription is missing */}
      {isSeoIncomplete && !seoBannerDismissed && (
        <div className="flex items-center gap-2.5 px-4 py-2 bg-amber-950 border-b border-amber-500/40 text-amber-100 text-xs font-medium z-20 shadow-xs">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span className="text-amber-200">
            <strong className="text-amber-100 font-bold">SEO belum lengkap.</strong>{" "}
            {!seoData.seoTitle && !seoData.seoDescription
              ? "SEO Title dan Meta Description belum diisi."
              : !seoData.seoTitle
              ? "SEO Title belum diisi."
              : "Meta Description belum diisi."}{" "}
            Lengkapi agar halaman muncul optimal di Google.
          </span>
          <button
            onClick={() => setShowSeoModal(true)}
            className="ml-auto shrink-0 px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[11px] transition-all cursor-pointer shadow-xs"
          >
            Isi Sekarang
          </button>
          <button
            onClick={() => setSeoBannerDismissed(true)}
            className="p-1 rounded-md hover:bg-amber-900/60 text-amber-300 hover:text-white transition cursor-pointer"
            title="Tutup peringatan"
          >
            <X className="w-4 h-4" />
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-xl font-bold">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Hapus Draft Situs Ini?</h3>
                <p className="text-xs text-slate-500">Tindakan ini permanen & tidak bisa dibatalkan</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              Apakah Anda yakin ingin menghapus situs <strong className="text-slate-900">"{title}"</strong>? Seluruh konten layout, gambar, dan media situs akan dihapus dari database.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteSite}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-xs"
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
