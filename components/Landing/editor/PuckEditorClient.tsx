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
  MoreHorizontal,
} from "lucide-react";
import { config } from "@/lib/puckeditor/config";
import Modal from "@/components/ui/Modal";
import PublishModal from "./PublishModal";
import UnpublishModal from "./UnpublishModal";
import SiteSettingsModal from "./SiteSettingsModal";
import { EditorContextProvider } from "@/lib/puckeditor/EditorContext";
import { ImageUploadField } from "./ImageUploadField";
import GlobalLeadModal from "@/components/public/GlobalLeadModal";

interface PuckEditorClientProps {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  status: string;
  slug: string;
  layoutId?: string | null;
  themeOverrides?: any;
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
  themeOverrides,
}: {
  children: React.ReactNode;
  document?: Document;
  layoutId?: string;
  themeOverrides?: any;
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

  // Inject themeOverrides CSS colors dynamically into iframe
  useEffect(() => {
    if (!iframeDoc || !themeOverrides) return;
    const primary = themeOverrides.primary;
    const secondary = themeOverrides.secondary;
    const background = themeOverrides.background;

    const id = "puck-theme-colors-custom";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
    }

    let css = "";
    if (primary) {
      css += `
        :root, .puck-site-render, .public-page {
          --color-sage: ${primary} !important;
          --primary-gold: ${primary} !important;
          --primary-orange: ${primary} !important;
          --ip-primary: ${primary} !important;
        }
        .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us {
          background-color: ${primary} !important;
          border-color: ${primary} !important;
        }
      `;
    }
    if (secondary) {
      css += `
        :root, .puck-site-render, .public-page {
          --color-terracotta: ${secondary} !important;
          --primary-gold-light: ${secondary} !important;
          --primary-orange-light: ${secondary} !important;
          --color-sage-light: ${secondary} !important;
        }
      `;
    }
    if (background) {
      css += `
        :root, .puck-site-render, .public-page, body {
          --color-bg: ${background} !important;
          --bg-cream: ${background} !important;
          --gray-bg: ${background} !important;
          background-color: ${background} !important;
        }
      `;
    }
    style.textContent = css;
  }, [iframeDoc, themeOverrides]);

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

  // Intercept all link clicks inside the editor iframe to prevent nested editor looping
  useEffect(() => {
    if (!iframeDoc) return;

    const handleIframeClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // If clicking inside an active inline text editor, let user edit without opening modal or navigating
      const isEditable = Boolean(
        target.isContentEditable ||
        target.closest("[contenteditable='true']") ||
        target.closest(".puck-inline-text")
      );

      // Check if target or any parent is an anchor or booking CTA
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      const bookingEl = target.closest(
        ".open-booking-modal, .btn-book-now, .btn-hero-cta, .btn-book-consult, [href='#book'], [href='#booking'], [href='#contact-btn']"
      );

      // 1. If clicking a booking CTA and NOT editing text, open the GlobalLeadModal
      if (bookingEl && !isEditable) {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent("open-global-lead-modal"));
        return;
      }

      // 2. If it's an anchor tag (or inside one)
      if (anchor) {
        const href = anchor.getAttribute("href");

        // Always prevent default link navigation in the editor canvas!
        e.preventDefault();

        // If not editing text, handle in-page section scrolling
        if (!isEditable && href && href.startsWith("#") && href.length > 1) {
          try {
            const targetSection = iframeDoc.querySelector(href);
            if (targetSection) {
              targetSection.scrollIntoView({ behavior: "smooth" });
            }
          } catch (err) {
            // ignore invalid selectors
          }
        }
      }
    };

    iframeDoc.addEventListener("click", handleIframeClick, true);
    return () => {
      iframeDoc.removeEventListener("click", handleIframeClick, true);
    };
  }, [iframeDoc]);

  return (
    <div className="puck-site-render public-page" style={{ minHeight: "100vh", overflow: "visible" }}>
      {children}
    </div>
  );
}

/** Automatically closes sidebars on mobile initial load so the canvas takes 100% space. */
function MobilePuckInitializer() {
  const { dispatch } = usePuck();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    if (typeof window !== "undefined" && window.innerWidth < 640) {
      dispatch({
        type: "setUi",
        ui: {
          leftSideBarVisible: false,
          rightSideBarVisible: false,
        },
      });
    }
  }, [dispatch]);

  return null;
}



export default function PuckEditorClient({
  siteId,
  initialTitle,
  initialData,
  status: initialStatus,
  slug,
  layoutId,
  themeOverrides,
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

  // Mobile UI state
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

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
    <EditorContextProvider siteId={siteId}>
    <div className="flex flex-col overflow-hidden bg-slate-50" style={{ height: '100dvh' }}>
      {/* Integrated Single Top Navigation Header */}
      <header className="relative px-3 sm:px-5 bg-white border-b border-slate-200 flex items-center justify-between z-30 shrink-0 h-13 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        {/* ── Left: Back · Title · Badge · Save Status ── */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          {/* Back button */}
          <a
            href="/dashboard"
            className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100/70 hover:bg-slate-100 border border-slate-200/80 transition-all duration-150 shrink-0 shadow-2xs"
            title="Kembali ke Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-800 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </a>

          <div className="w-px h-4 sm:h-5 bg-slate-200 shrink-0" />

          {/* Editable title + status */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative group flex items-center min-w-0">
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Judul Situs..."
                className="font-bold text-xs sm:text-sm bg-transparent text-slate-900 placeholder:text-slate-400 border border-transparent hover:border-slate-200 focus:border-emerald-500/70 focus:bg-slate-50/50 rounded-md px-2 py-1 transition-all duration-150 max-w-32 sm:max-w-64 truncate outline-none"
              />
              <Pencil className="w-3.5 h-3.5 ml-1 text-slate-400 opacity-50 group-hover:opacity-100 transition-opacity shrink-0 pointer-events-none" />
            </div>

            <span
              className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                status === "published"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                  : "bg-amber-50 text-amber-700 border border-amber-200/80"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${status === "published" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`} />
              {status === "published" ? "Live" : "Draft"}
            </span>

            {/* Compact Autosave Status */}
            <div className="shrink-0 pl-0.5">
              {saveStatus === "saving" && (
                <span className="text-amber-600 flex items-center gap-1.5 text-xs font-medium animate-pulse">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="hidden md:inline">Menyimpan...</span>
                </span>
              )}
              {saveStatus === "saved" && (
                <span className="text-emerald-600 flex items-center gap-1.5 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="hidden md:inline">Tersimpan</span>
                </span>
              )}
              {saveStatus === "error" && (
                <span className="text-rose-600 flex items-center gap-1.5 text-xs font-semibold">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                  <span>Gagal</span>
                </span>
              )}
              {saveStatus === "idle" && (
                <span className="text-slate-400 flex items-center gap-1.5 text-xs font-medium">
                  <Save className="w-3.5 h-3.5 text-slate-400" />
                  <span className="hidden md:inline">Auto-Draft</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Right: Action buttons (desktop only) ── */}
        <div className="hidden sm:flex items-center gap-1.5 sm:gap-2">
          {/* SEO Settings Button */}
          <button
            onClick={() => setShowSeoModal(true)}
            className={`relative group flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer shadow-2xs ${
              isSeoIncomplete
                ? "text-amber-700 bg-amber-50 hover:bg-amber-100/80 border border-amber-300/80"
                : "text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80"
            }`}
            title={isSeoIncomplete ? "SEO belum lengkap — klik untuk mengisi" : "Pengaturan SEO & Sosial"}
          >
            <Search className={`w-3.5 h-3.5 ${isSeoIncomplete ? "text-amber-600" : "text-slate-500 group-hover:text-slate-700"}`} />
            <span>SEO</span>
            {isSeoIncomplete && (
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse shrink-0" />
            )}
          </button>

          {/* Hapus Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="group flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50/80 border border-slate-200 hover:border-rose-200 transition-all duration-150 cursor-pointer shadow-2xs"
            title="Hapus draft situs ini"
          >
            <Trash2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-500 transition-colors" />
            <span className="hidden sm:inline">Hapus</span>
          </button>

          {/* Vertical divider */}
          <div className="w-px h-4 sm:h-5 bg-slate-200/80 mx-0.5" />

          {/* Unpublish Button (when published) */}
          {status === "published" && (
            <button
              onClick={() => setShowUnpublishModal(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all duration-150 cursor-pointer shadow-2xs"
              title="Batalkan publikasi situs ini"
            >
              <AlertOctagon className="w-3.5 h-3.5 text-amber-500" />
              <span>Unpublish</span>
            </button>
          )}

          {/* Publish / Republish Button */}
          <button
            onClick={() => setShowPublishModal(true)}
            className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer shadow-2xs ${
              status === "published"
                ? "text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200"
                : "text-white bg-sky-600 hover:bg-sky-500 border border-sky-600 shadow-xs"
            }`}
            title={status === "published" ? "Perbarui publikasi situs" : "Publikasikan situs ke publik"}
          >
            <Globe className={`w-3.5 h-3.5 ${status === "published" ? "text-sky-600" : "text-sky-100"}`} />
            <span>{status === "published" ? "Republish" : "Publish"}</span>
          </button>

          {/* Primary CTA: Simpan */}
          <button
            onClick={handleManualSave}
            disabled={saveStatus === "saving"}
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-xs shadow-xs border border-emerald-500 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saveStatus === "saving" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
            ) : (
              <Save className="w-3.5 h-3.5 text-white" />
            )}
            <span>Simpan</span>
          </button>
        </div>

        {/* ── Right: Mobile compact actions (visible only <sm) ── */}
        <div className="flex sm:hidden items-center gap-2">
          {/* Save status indicator icon */}
          <div className="shrink-0">
            {saveStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin text-amber-500" />}
            {saveStatus === "saved" && <Check className="w-4 h-4 text-emerald-500" />}
            {saveStatus === "error" && <AlertCircle className="w-4 h-4 text-rose-500" />}
          </div>

          {/* Mobile Kebab / More button */}
          <button
            type="button"
            onClick={() => setMobileMoreOpen((v) => !v)}
            className="relative flex items-center justify-center w-8 h-8 rounded-xl text-slate-700 bg-white hover:bg-slate-50 active:scale-95 border border-slate-200 shadow-2xs transition-all cursor-pointer"
            title="Menu opsi halaman"
          >
            <MoreHorizontal className="w-4 h-4" />
            {isSeoIncomplete && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-500 border-2 border-white rounded-full" />
            )}
          </button>
        </div>
      </header>

      {/* ── Mobile Kebab Dropdown Menu Modal / Sheet ── */}
      {mobileMoreOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-[90] sm:hidden backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setMobileMoreOpen(false)}
          />

          {/* Menu Dropdown Card */}
          <div className="fixed top-13 right-3 z-[95] sm:hidden w-[280px] bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-2 space-y-1 animate-in zoom-in-95 duration-150">
            <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Menu Editor</span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  status === "published"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {status === "published" ? "LIVE" : "DRAFT"}
              </span>
            </div>

            {/* Simpan Perubahan Button */}
            <button
              type="button"
              onClick={() => {
                handleManualSave();
                setMobileMoreOpen(false);
              }}
              disabled={saveStatus === "saving"}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer disabled:opacity-50"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                {saveStatus === "saving" ? (
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                ) : saveStatus === "saved" ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Save className="w-4 h-4 text-emerald-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs text-slate-800">Simpan Perubahan</div>
                <div className="text-[10px] text-slate-500 font-normal truncate">
                  {saveStatus === "saving"
                    ? "Menyimpan ke database..."
                    : saveStatus === "saved"
                    ? "Semua perubahan tersimpan"
                    : "Simpan draft halaman ini"}
                </div>
              </div>
            </button>

            {/* Publish / Republish Button */}
            <button
              type="button"
              onClick={() => {
                setShowPublishModal(true);
                setMobileMoreOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
                <Globe className="w-4 h-4 text-sky-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs text-slate-800">
                  {status === "published" ? "Perbarui Publikasi" : "Publikasikan Halaman"}
                </div>
                <div className="text-[10px] text-slate-500 font-normal truncate">
                  {status === "published" ? "Update situs live publik" : "Online-kan landing page Anda"}
                </div>
              </div>
            </button>

            <div className="my-1 border-t border-slate-100" />

            {/* Pengaturan SEO */}
            <button
              type="button"
              onClick={() => {
                setShowSeoModal(true);
                setMobileMoreOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition text-left cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100 relative">
                <Search className="w-4 h-4 text-amber-600" />
                {isSeoIncomplete && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-500 rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-xs text-slate-800">Pengaturan SEO</div>
                <div className="text-[10px] text-slate-500 font-normal">
                  {isSeoIncomplete ? "Belum lengkap" : "Siap mesin pencari"}
                </div>
              </div>
              {isSeoIncomplete && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded-md">
                  Perlu diisi
                </span>
              )}
            </button>

            {/* Unpublish (if Live) */}
            {status === "published" && (
              <button
                type="button"
                onClick={() => {
                  setShowUnpublishModal(true);
                  setMobileMoreOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-amber-50/60 active:bg-amber-100/60 transition text-left cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                  <AlertOctagon className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs text-amber-800">Batalkan Publikasi</div>
                  <div className="text-[10px] text-amber-600/80 font-normal">Jadikan draft kembali</div>
                </div>
              </button>
            )}

            {/* Hapus Landing Page */}
            <button
              type="button"
              onClick={() => {
                setShowDeleteModal(true);
                setMobileMoreOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-rose-50 active:bg-rose-100 transition text-left cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100">
                <Trash2 className="w-4 h-4 text-rose-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-xs text-rose-700">Hapus Halaman</div>
                <div className="text-[10px] text-rose-500/80 font-normal">Hapus draft secara permanen</div>
              </div>
            </button>
          </div>
        </>
      )}

      {/* SEO Warning Banner — visible when seoTitle or seoDescription is missing */}
      {isSeoIncomplete && !seoBannerDismissed && (
        <div className="bg-amber-50/90 border-b border-amber-200/80 px-4 py-2 flex items-center justify-between gap-3 text-xs text-amber-900 z-20 shadow-2xs backdrop-blur-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex items-center justify-center p-1 rounded-md bg-amber-100 text-amber-700 border border-amber-200/80 shrink-0">
              <AlertTriangle className="w-3.5 h-3.5" />
            </span>
            <p className="truncate font-medium">
              <strong className="font-semibold text-amber-950">SEO Belum Lengkap:</strong>{" "}
              <span className="text-amber-900/90">
                {!seoData.seoTitle && !seoData.seoDescription
                  ? "SEO Title & Meta Description belum diisi."
                  : !seoData.seoTitle
                  ? "SEO Title belum diisi."
                  : "Meta Description belum diisi."}{" "}
                Lengkapi agar halaman optimal di mesin pencari.
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowSeoModal(true)}
              className="px-3 py-1 rounded-md bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-xs transition-colors cursor-pointer shadow-2xs flex items-center gap-1.5"
            >
              <Search className="w-3 h-3" />
              <span>Lengkapi SEO</span>
            </button>
            <button
              onClick={() => setSeoBannerDismissed(true)}
              className="p-1 rounded-md text-amber-600 hover:text-amber-900 hover:bg-amber-100/80 transition-colors cursor-pointer"
              title="Tutup Peringatan"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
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
            header: () => <MobilePuckInitializer />,
            iframe: ({ children, document }) => (
              <PuckIframeWrapper document={document} layoutId={layoutId || undefined} themeOverrides={themeOverrides}>
                {children}
              </PuckIframeWrapper>
            ),
            fieldTypes: {
              custom: ({ field, value, onChange, id, readOnly }: any) => (
                <ImageUploadField
                  value={value ?? ""}
                  onChange={onChange}
                  label={(field as any).label}
                  id={id}
                  readOnly={readOnly}
                />
              ),
            } as any,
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
       {/* Global Lead Modal for booking in editor */}
       <GlobalLeadModal siteId={siteId} />
     </div>
     </EditorContextProvider>
   );
 }
