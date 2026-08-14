"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Puck, usePuck } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import "@puckeditor/core/dist/index.css";
import {
  Pencil,
  Check,
  AlertCircle,
  AlertTriangle,
  Save,
  Trash2,
  AlertOctagon,
  Globe,
  ArrowLeft,
  Loader2,
  Search,
  X,
  Undo2,
  Redo2,
} from "lucide-react";
import { config } from "@/lib/puck/config";
import Modal from "@/components/ui/Modal";
import PublishModal from "./PublishModal";
import UnpublishModal from "./UnpublishModal";
import SiteSettingsModal from "./SiteSettingsModal";

interface PuckEditorClientProps {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  status: string;
  slug: string;
  layoutId?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  onSaveCompleted?: (updatedSite: any) => void;
}

/** Separate component so hooks are called at the top level (Rules of Hooks). */
function PuckIframeWrapper({
  children,
  document: iframeDoc,
  layoutId,
}: {
  children: React.ReactNode;
  document?: Document;
  layoutId?: string;
}) {
  useEffect(() => {
    if (!iframeDoc) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const activeLayout = layoutId || "petcare";

    // Preconnect for Google Fonts
    const preconnects = [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
    ];
    preconnects.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "preconnect";
        link.href = href;
        if (href.includes("gstatic")) link.crossOrigin = "anonymous";
        iframeDoc.head.appendChild(link);
      }
    });

    // All stylesheets — absolute URLs so the iframe can resolve them
    const cssFiles = [
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Fredoka:wght@300..700&family=Plus+Jakarta+Sans:wght@300..800&display=swap",
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
      `${origin}/themes/${activeLayout}-theme.css`,
    ];
    cssFiles.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        iframeDoc.head.appendChild(link);
      }
    });
  }, [iframeDoc, layoutId]);

  // Inject a no-breakpoint override so the editor preview always renders
  // the full desktop layout regardless of iframe width / zoom.
  useEffect(() => {
    if (!iframeDoc) return;
    const id = "puck-editor-no-breakpoint";
    if (iframeDoc.getElementById(id)) return;
    const style = iframeDoc.createElement("style");
    style.id = id;
    style.textContent = `
      /* Editor: keep desktop grid layout — ignore viewport breakpoints */
      .hero-grid { --grid-cols: unset !important; }
      .about-grid-container { --about-grid-cols: unset !important; }
      .about-stats-grid { --about-stats-cols: unset !important; }
      .services-grid { --services-cols: unset !important; }
      .services-cards-grid { --services-cards-cols: unset !important; }
      .why-features-grid { --why-cols: unset !important; }
      .doctors-grid { --doctors-cols: unset !important; }
      .testimonials-grid { --testimonials-cols: unset !important; }
      .custom-columns-grid { --custom-cols: unset !important; }
      .hero-left, .hero-right { text-align: unset !important; align-items: unset !important; }
      .hero-description { text-align: unset !important; }
      .hero-cta-group { justify-content: unset !important; }
      .nav-links { display: flex !important; position: static !important; flex-direction: row !important; }
    `;
    iframeDoc.head.appendChild(style);
  }, [iframeDoc]);

  return (
    <div className="puck-site-render public-page" style={{ minHeight: "100vh", overflow: "visible" }}>
      {children}
    </div>
  );
}

/** Undo/Redo buttons — must live inside <Puck> to access usePuck context. */
function UndoRedoButtons() {
  const { history } = usePuck();
  const canUndo = history?.hasPast ?? false;
  const canRedo = history?.hasFuture ?? false;
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => history?.back?.()}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
        className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
      >
        <Undo2 className="w-4 h-4 text-slate-600" />
      </button>
      <button
        onClick={() => history?.forward?.()}
        disabled={!canRedo}
        title="Redo (Ctrl+Y)"
        className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150 shadow-sm"
      >
        <Redo2 className="w-4 h-4 text-slate-600" />
      </button>
    </div>
  );
}

export default function PuckEditorClient({
  siteId,
  initialTitle,
  initialData,
  status: initialStatus,
  slug,
  layoutId,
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
    const cssFiles = [
      "/themes/classic-theme.css",
      "/themes/petcare-theme.css",
      "/themes/vetcare-theme.css",
    ];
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
{/* ── Left: Back · Dot · Title · Badge · Save Status ── */}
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

    {/* Compact Autosave Status */}
    <div className="shrink-0 pl-1">
      {saveStatus === "saving" && (
        <span className="text-amber-600 flex items-center gap-1.5 text-[11px] font-semibold animate-pulse">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span className="hidden md:inline">Menyimpan...</span>
        </span>
      )}
      {saveStatus === "saved" && (
        <span className="text-emerald-600 flex items-center gap-1.5 text-[11px] font-bold">
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span className="hidden md:inline">Autosave Aktif</span>
        </span>
      )}
      {saveStatus === "error" && (
        <span className="text-rose-600 flex items-center gap-1.5 text-[11px] font-bold">
          <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
          <span>Gagal</span>
        </span>
      )}
      {saveStatus === "idle" && (
        <span className="text-slate-400 flex items-center gap-1.5 text-[11px] font-semibold">
          <Save className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden md:inline">Auto-Draft</span>
        </span>
      )}
    </div>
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
        <style>{`
          /* ── Hide scrollbars on editor panels without breaking scroll ── */
          [class*="puck-layout-right"],
          [class*="PuckLayout"] aside,
          .Puck-rightSidebar,
          [class*="puck-layout-left"],
          [class*="PuckLayout"] > div:first-child aside {
            scrollbar-width: none !important;       /* Firefox */
            -ms-overflow-style: none !important;    /* IE/Edge */
          }
          [class*="puck-layout-right"]::-webkit-scrollbar,
          [class*="PuckLayout"] aside::-webkit-scrollbar,
          .Puck-rightSidebar::-webkit-scrollbar,
          [class*="puck-layout-left"]::-webkit-scrollbar,
          [class*="PuckLayout"] > div:first-child aside::-webkit-scrollbar {
            display: none !important;               /* Chrome/Safari */
          }

          /* ── Add padding at the bottom of the sidebar form to prevent fields getting stuck ── */
          .puck-editor aside form,
          [class*="PuckLayout"] aside form,
          .Puck-rightSidebar form,
          [class*="puck-layout-right"] form {
            padding-bottom: 300px !important;
          }

          /* ── Ensure iframe wrapper is full-width ── */
          .puck-site-render.public-page {
            width: 100%;
          }
        `}</style>
        <Puck
          config={config}
          data={data}
          onChange={handlePuckChange}
          overrides={{
            header: () => (
              <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 bg-[#f5f7fa]">
                <UndoRedoButtons />
              </div>
            ),
            iframe: ({ children, document }) => (
              <PuckIframeWrapper document={document} layoutId={layoutId || undefined}>
                {children}
              </PuckIframeWrapper>
            ),
          }}
        />
      </div>

      {/* MODAL 1: Safety Confirmation Modal for Deleting Draft */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Hapus Landing Page?"
        description={`Anda yakin ingin menghapus situs "${title}" secara permanen?`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>Tindakan ini tidak dapat dibatalkan. Semua data & prospek situs ini akan dihapus dari database.</span>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
            <button
              type="button"
              onClick={() => setShowDeleteModal(false)}
              disabled={isDeleting}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleDeleteSite}
              disabled={isDeleting}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                  <span>Menghapus...</span>
                </>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5 text-white" />
                  <span>Ya, Hapus Permanen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: Confirmation Modal for Publishing Site */}
      {showPublishModal && (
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
      )}

      {/* MODAL 3: Confirmation Modal for Unpublishing Site */}
      {showUnpublishModal && (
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
      )}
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
