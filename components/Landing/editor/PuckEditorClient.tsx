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
      <header className="px-5 py-3 bg-white border-b border-gray-200 flex items-center justify-between z-30 shadow-xs">
        {/* Left Section: Back link, Title, Status */}
        <div className="flex items-center gap-3">
          <a
            href="/dashboard"
            className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-all flex items-center gap-1.5"
            title="Kembali ke Dashboard"
          >
            <span className="text-gray-500 font-bold">&larr;</span> Dashboard
          </a>

          <div className="h-4 w-px bg-gray-200" />

          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Judul Situs..."
                className="font-bold text-sm bg-transparent border-b border-dashed border-gray-300 hover:border-emerald-600 focus:border-emerald-600 focus:outline-none px-1.5 py-0.5 text-gray-900 transition-colors max-w-50 sm:max-w-75 truncate"
              />
              <span className="text-gray-400 text-xs ml-1 hover:text-gray-600 cursor-pointer">
                <Pencil className="w-3.5 h-3.5 inline" />
              </span>
            </div>

            <span
              className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                status === "published"
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-amber-100 text-amber-800 border border-amber-300"
              }`}
            >
              {status === "published" ? "Live" : "Draft"}
            </span>
          </div>
        </div>

        {/* Middle Section: Autosave Status Indicator */}
        <div className="hidden md:flex items-center text-xs font-medium px-3 py-1 rounded-md bg-gray-50 border border-gray-100">
          {saveStatus === "saving" && (
            <span className="text-amber-600 font-semibold flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Menyimpan perubahan...
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="text-emerald-600 font-semibold flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Autosave Tersimpan ke DB
            </span>
          )}
          {saveStatus === "error" && (
            <span className="text-red-600 font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> {errorMessage || "Gagal menyimpan"}
            </span>
          )}
          {saveStatus === "idle" && (
            <span className="text-gray-500 flex items-center gap-1">
              <Save className="w-3.5 h-3.5" /> Auto-Draft Aktif
            </span>
          )}
        </div>

        {/* Right Section: Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* SEO Settings Button — with warning dot if incomplete */}
          <button
            onClick={() => setShowSeoModal(true)}
            className={`relative px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
              isSeoIncomplete
                ? "border-amber-400 text-amber-700 bg-amber-50 hover:bg-amber-100"
                : "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
            }`}
            title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial Media"}
          >
            <Search className="w-3.5 h-3.5" />
            <span>SEO</span>
            {isSeoIncomplete && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white animate-pulse" />
            )}
          </button>

          {/* Hapus Draft Button (Red Safety Option) */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
            title="Hapus draft situs ini"
          >
            <Trash2 className="w-3.5 h-3.5" /> <span>Hapus Draft</span>
          </button>

          {/* Action: Unpublish Button (visible when published) */}
          {status === "published" && (
            <button
              onClick={() => setShowUnpublishModal(true)}
              className="px-3 py-1.5 rounded-lg border border-amber-500 text-amber-700 hover:bg-amber-50 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
              title="Batalkan publikasi situs ini"
            >
              <AlertOctagon className="w-3.5 h-3.5" /> <span>Unpublish</span>
            </button>
          )}

          {/* Secondary Action: Publish Button (with confirmation modal) */}
          <button
            onClick={() => setShowPublishModal(true)}
            className="px-3 py-1.5 rounded-lg border border-sky-600 text-sky-700 hover:bg-sky-50 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
            title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
          >
            <Globe className="w-3.5 h-3.5" /> <span>{status === "published" ? "Republish" : "Publikasikan"}</span>
          </button>

          {/* PRIMARY UTAMA: Simpan Draft Button (Highlighted Emerald/Forest Green) */}
          <button
            onClick={handleManualSave}
            disabled={saveStatus === "saving"}
            className="px-4 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold text-xs shadow-sm hover:shadow transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer border border-[#12352A]"
          >
            <Save className="w-3.5 h-3.5" /> <span>Simpan Draft</span>
          </button>
        </div>
      </header>

      {/* SEO Warning Banner — visible when seoTitle or seoDescription is missing */}
      {isSeoIncomplete && !seoBannerDismissed && (
        <div className="flex items-center gap-2.5 px-4 py-2 bg-amber-50 border-b border-amber-200 text-amber-800 text-xs font-medium z-20">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
          <span>
            <strong>SEO belum lengkap.</strong>{" "}
            {!seoData.seoTitle && !seoData.seoDescription
              ? "SEO Title dan Meta Description belum diisi."
              : !seoData.seoTitle
              ? "SEO Title belum diisi."
              : "Meta Description belum diisi."}{" "}
            Lengkapi agar halaman muncul optimal di Google.
          </span>
          <button
            onClick={() => setShowSeoModal(true)}
            className="ml-auto shrink-0 px-2.5 py-1 rounded-lg bg-amber-500 text-white text-[10px] font-bold hover:bg-amber-600 transition cursor-pointer"
          >
            Isi Sekarang
          </button>
          <button
            onClick={() => setSeoBannerDismissed(true)}
            className="p-1 rounded-md hover:bg-amber-100 text-amber-500 hover:text-amber-700 transition cursor-pointer"
            title="Tutup peringatan"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Puck Editor Area */}
      <div className="flex-1 overflow-hidden relative">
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
