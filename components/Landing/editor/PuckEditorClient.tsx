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
        className="relative px-4 bg-[#f5f7fa] border-b border-slate-800 flex items-center justify-between z-30 shrink-0"
        style={{
          height: "52px",
          boxShadow: "0 1px 0 0 rgba(255,255,255,0.05), 0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
{/* ── Left: Back · Dot · Title · Badge ── */}
<div className="flex items-center gap-3 min-w-0">
  {/* Back button */}
  <a
    href="/dashboard"
    className="group flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow transition-all duration-150 shrink-0"
    title="Kembali ke Dashboard"
  >
    <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform duration-150 group-hover:-translate-x-0.5" />
    <span className="hidden sm:inline">Dashboard</span>
  </a>

  <div className="w-px h-6 bg-slate-200 shrink-0" />

  {/* Accent dot */}
  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />

  {/* Editable title + status */}
  <div className="flex items-center gap-3 min-w-0">
    <div className="relative group flex items-center min-w-0">
      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Judul Situs..."
        className="font-bold text-base bg-transparent text-slate-800 placeholder:text-slate-400 border-b-2 border-transparent hover:border-slate-300 focus:border-emerald-500 focus:outline-none px-1 py-1 transition-all duration-150 max-w-44 sm:max-w-72 truncate"
      />
      <Pencil className="w-4 h-4 ml-2 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0" />
    </div>

    <span
      className={`shrink-0 inline-flex items-center gap-2 text-[11px] px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-sm ${
        status === "published"
          ? "bg-emerald-100 text-emerald-700 border border-emerald-300"
          : "bg-amber-100 text-amber-700 border border-amber-300"
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${status === "published" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`} />
      {status === "published" ? "Live" : "Draft"}
    </span>
  </div>
</div>

{/* ── Center: Autosave pill ── */}
<div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
  <div className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full bg-white border border-slate-200 shadow-md justify-center transition-all duration-300">
    {saveStatus === "saving" && (
      <span className="text-amber-600 flex items-center gap-2 font-semibold">
        <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
        Menyimpan...
      </span>
    )}
    {saveStatus === "saved" && (
      <span className="text-emerald-600 flex items-center gap-2 font-semibold">
        <Check className="w-4 h-4 text-emerald-500" />
        Autosave Tersimpan
      </span>
    )}
    {saveStatus === "error" && (
      <span className="text-rose-600 flex items-center gap-2 font-semibold">
        <AlertCircle className="w-4 h-4 text-rose-500" />
        {errorMessage || "Gagal menyimpan"}
      </span>
    )}
    {saveStatus === "idle" && (
      <span className="text-slate-500 flex items-center gap-2 font-medium">
        <Save className="w-4 h-4 text-slate-400" />
        Auto-draft aktif
      </span>
    )}
  </div>
</div>

{/* ── Right: Action buttons ── */}
<div className="flex items-center gap-2.5">
  {/* SEO Settings Button */}
  <button
    onClick={() => setShowSeoModal(true)}
    className={`relative group flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer shadow-sm ${
      isSeoIncomplete
        ? "text-amber-700 bg-amber-100 hover:bg-amber-200 border border-amber-400 shadow-md"
        : "text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-800 border border-slate-200 hover:border-slate-300"
    }`}
    title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial"}
  >
    <Search className={`w-4 h-4 ${isSeoIncomplete ? "text-amber-500" : "text-slate-400 group-hover:text-slate-600"}`} />
    <span>SEO</span>
    {isSeoIncomplete && (
      <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(245,158,11,0.6)] animate-pulse" />
    )}
  </button>

  {/* Hapus Button */}
  <button
    onClick={() => setShowDeleteModal(true)}
    className="group flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 transition-all duration-150 cursor-pointer shadow-sm"
    title="Hapus draft situs ini"
  >
    <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-rose-500" />
    <span className="hidden sm:inline">Hapus</span>
  </button>

  {/* Vertical divider */}
  <div className="w-px h-6 bg-slate-200 mx-1" />

  {/* Unpublish Button (when published) */}
  {status === "published" && (
    <button
      onClick={() => setShowUnpublishModal(true)}
      className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 border border-amber-300 hover:border-amber-400 transition-all duration-150 cursor-pointer shadow-sm"
      title="Batalkan publikasi situs ini"
    >
      <AlertOctagon className="w-4 h-4 text-amber-500" />
      <span>Unpublish</span>
    </button>
  )}

  {/* Publish / Republish Button */}
  <button
    onClick={() => setShowPublishModal(true)}
    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer shadow-sm ${
      status === "published"
        ? "text-sky-700 bg-sky-100 hover:bg-sky-200 border border-sky-300 hover:border-sky-400"
        : "text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 border border-sky-500 shadow-md"
    }`}
    title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
  >
    <Globe className={`w-4 h-4 ${status === "published" ? "text-sky-500" : "text-sky-200"}`} />
    <span>{status === "published" ? "Republish" : "Publish"}</span>
  </button>

  {/* Primary CTA: Simpan */}
  <button
    onClick={handleManualSave}
    disabled={saveStatus === "saving"}
    className="flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-sm shadow-md border border-emerald-400 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
  >
    {saveStatus === "saving" ? (
      <Loader2 className="w-4 h-4 animate-spin text-white" />
    ) : (
      <Save className="w-4 h-4 text-white" />
    )}
    <span>Simpan</span>
  </button>
</div>
</header>

{/* SEO Warning Banner — visible when seoTitle or seoDescription is missing */}
{isSeoIncomplete && !seoBannerDismissed && (
  <div className="flex items-center gap-3 px-5 py-3 bg-amber-50 border-b border-amber-300 text-amber-800 text-sm font-medium z-20 shadow-sm">
    <AlertCircle className="w-5 h-5 shrink-0 text-amber-500" />
    <span>
      <strong className="text-amber-900 font-bold">SEO belum lengkap.</strong>{" "}
      {!seoData.seoTitle && !seoData.seoDescription
        ? "SEO Title dan Meta Description belum diisi."
        : !seoData.seoTitle
        ? "SEO Title belum diisi."
        : "Meta Description belum diisi."}{" "}
      Lengkapi agar halaman muncul optimal di Google.
    </span>
    <button
      onClick={() => setShowSeoModal(true)}
      className="ml-auto shrink-0 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-white font-extrabold text-sm transition-all cursor-pointer shadow-md"
    >
      Isi Sekarang
    </button>
    <button
      onClick={() => setSeoBannerDismissed(true)}
      className="p-1.5 rounded-lg hover:bg-amber-200 text-amber-600 hover:text-amber-800 transition cursor-pointer"
      title="Tutup peringatan"
    >
      <X className="w-5 h-5" />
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
