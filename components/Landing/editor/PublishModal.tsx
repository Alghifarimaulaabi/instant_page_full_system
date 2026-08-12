"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Globe,
  AlertTriangle,
  Check,
  X,
  Rocket,
  Sparkles,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";

interface PublishModalProps {
  siteId: string;
  siteTitle: string;
  currentSlug: string;
  open: boolean;
  onClose: () => void;
  onPublished: (updatedSite: { slug: string; status: string; publishedAt?: string }) => void;
}

type SlugCheckState = "idle" | "checking" | "available" | "unavailable";

const SLUG_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export default function PublishModal({
  siteId,
  siteTitle,
  currentSlug,
  open,
  onClose,
  onPublished,
}: PublishModalProps) {
  const [slug, setSlug] = useState(currentSlug || "");
  const [slugState, setSlugState] = useState<SlugCheckState>("idle");
  const [reason, setReason] = useState<string | null>(null);
  const [step, setStep] = useState<"edit" | "confirm" | "success">("edit");
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const slugInputRef = useRef<HTMLInputElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const successActionRef = useRef<HTMLButtonElement>(null);

  // Helper to sanitize slug on input
  const formatSlug = (value: string) => {
    return value
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  };

  // Check slug availability against GET /api/sites/check-slug
  const checkSlugAvailability = useCallback(
    async (targetSlug: string) => {
      if (!targetSlug) { setSlugState("unavailable"); setReason("Slug tidak boleh kosong"); return; }
      if (targetSlug.length < 3) { setSlugState("unavailable"); setReason("Slug minimal 3 karakter"); return; }
      if (targetSlug.length > 63) { setSlugState("unavailable"); setReason("Slug maksimal 63 karakter"); return; }
      if (!SLUG_REGEX.test(targetSlug)) { setSlugState("unavailable"); setReason("Slug hanya boleh huruf kecil, angka, dan strip"); return; }
      if (targetSlug === currentSlug) { setSlugState("available"); setReason(null); return; }

      setSlugState("checking");
      setReason(null);
      try {
        const res = await fetch(`/api/sites/check-slug?slug=${encodeURIComponent(targetSlug)}&siteId=${encodeURIComponent(siteId)}`);
        const json = await res.json();
        if (res.ok && json.success) {
          if (json.data.available) { setSlugState("available"); setReason(null); }
          else { setSlugState("unavailable"); setReason(json.data.reason || "Slug sudah digunakan"); }
        } else { setSlugState("unavailable"); setReason(json.error?.message || "Gagal memeriksa slug"); }
      } catch { setSlugState("unavailable"); setReason("Kesalahan koneksi saat memeriksa slug"); }
    },
    [siteId, currentSlug]
  );

  // Sync initial slug when modal opens and restore focus to the slug field
  useEffect(() => {
    if (!open) return;

    const initial = currentSlug || "";
    const timer = window.setTimeout(() => {
      setSlug(initial);
      setStep("edit");
      setPublishError(null);
      setPublishedUrl(null);
      if (initial && initial.length >= 3) {
        setSlugState("available");
        setReason(null);
      } else {
        setSlugState("idle");
        setReason(null);
      }

      window.setTimeout(() => {
        slugInputRef.current?.focus();
        slugInputRef.current?.select();
      }, 60);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [open, currentSlug]);

  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      if (step === "edit") {
        slugInputRef.current?.focus();
      } else if (step === "confirm") {
        confirmButtonRef.current?.focus();
      } else {
        successActionRef.current?.focus();
      }
    }, 80);

    return () => window.clearTimeout(focusTimer);
  }, [open, step]);

  // Handle slug text input change with debounce
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatSlug(e.target.value);
    setSlug(formatted);
    setPublishError(null);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setSlugState("checking");
    debounceTimerRef.current = setTimeout(() => checkSlugAvailability(formatted), 400);
  };

  useEffect(() => {
    return () => { if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current); };
  }, []);

  const handlePublish = async () => {
    setIsPublishing(true);
    setPublishError(null);
    try {
      let res = await fetch(`/api/sites/${siteId}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      if (res.status === 404) {
        res = await fetch(`/api/sites/${siteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, status: "published" }),
        });
      }
      const json = await res.json();
      if (res.ok && json.success) {
        const finalSlug = json.data?.slug || slug;
        const siteUrl = json.data?.url || `${window.location.origin}/${finalSlug}`;
        setPublishedUrl(siteUrl);
        setStep("success");
        onPublished({ slug: finalSlug, status: "published", publishedAt: json.data?.publishedAt || new Date().toISOString() });
      } else {
        setPublishError(json.error?.message || "Gagal mempublikasikan situs. Silakan coba lagi.");
      }
    } catch {
      setPublishError("Terjadi kesalahan jaringan saat mempublikasikan situs.");
    } finally {
      setIsPublishing(false);
    }
  };

  if (!open) return null;

  // All styles are inline to prevent template CSS (petcare/vetcare) from bleeding in
  const modal: React.CSSProperties = {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    color: "#111827",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: "14px",
    lineHeight: "1.5",
    boxSizing: "border-box",
    isolation: "isolate",
    padding: "1.5rem",
    borderRadius: "1rem",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.3)",
    width: "100%",
    maxWidth: "32rem",
  };

  const btn = (variant: "primary" | "secondary" | "danger" | "disabled"): React.CSSProperties => ({
    padding: "8px 18px",
    borderRadius: "10px",
    fontSize: "12px",
    fontWeight: 700,
    border: "none",
    cursor: variant === "disabled" ? "not-allowed" : "pointer",
    color: variant === "secondary" ? "#374151" : "#ffffff",
    backgroundColor:
      variant === "primary" ? "#12352A"
      : variant === "danger" ? "#059669"
      : variant === "disabled" ? "#9ca3af"
      : "#f3f4f6",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  });

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg max-h-[min(90vh,760px)] overflow-y-auto rounded-[28px] border border-(--line) bg-(--surface) p-4 text-left shadow-[0_24px_70px_rgba(7,26,23,0.12)] text-(--ink) sm:p-6 animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
        aria-labelledby="publish-modal-title"
        aria-describedby="publish-modal-description"
        aria-busy={isPublishing}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-(--line) pb-4 sm:pb-5">
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Globe className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 id="publish-modal-title" className="text-base font-extrabold leading-6 tracking-tight text-(--ink)">
                {step === "success"
                  ? "Situs Berhasil Dipublikasikan!"
                  : step === "confirm"
                  ? "Konfirmasi Publikasi Situs"
                  : "Pengaturan Pre-Publish"}
              </h2>
              <p id="publish-modal-description" className="mt-1 text-sm text-(--muted)">
                {step === "success"
                  ? "Situs Anda kini siap dibagikan dan dapat diakses publik."
                  : step === "confirm"
                  ? "Periksa URL publik sebelum Anda mengirimkan situs ke live."
                  : "Tentukan slug publik yang rapi dan mudah diingat."}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isPublishing}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-(--line) bg-(--surface-soft) text-(--muted) transition hover:text-(--ink) focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden disabled:cursor-not-allowed"
            aria-label="Tutup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Error Banner */}
        {publishError && (
          <div
            className="rounded-2xl border border-rose-200/80 bg-rose-50/90 p-3.5 text-sm text-rose-700 shadow-[0_10px_30px_rgba(190,24,93,0.08)] dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
            role="alert"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="space-y-1">
                <p className="font-semibold">Tidak dapat mempublikasikan situs</p>
                <p className="text-xs leading-5">{publishError}</p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Edit Slug */}
        {step === "edit" && (
          <div className="space-y-4 sm:space-y-5">
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-(--muted)">
                  Judul Situs
                </label>
                <div className="truncate rounded-2xl border border-(--line) bg-(--surface-soft) px-3.5 py-3 text-sm font-semibold text-(--ink)">
                  {siteTitle || "Tanpa Judul"}
                </div>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-(--muted)">
                    URL / Slug Publik
                  </label>
                  <div className="flex min-h-6 items-center">
                    {slugState === "checking" && (
                      <span className="flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Memeriksa...
                      </span>
                    )}
                    {slugState === "available" && (
                      <span className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" /> Slug tersedia
                      </span>
                    )}
                    {slugState === "unavailable" && (
                      <span className="flex items-center gap-1 rounded-full border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                        <X className="h-3.5 w-3.5" /> Slug tidak tersedia
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative flex items-center">
                  <span className="pointer-events-none absolute left-3 text-xs font-mono text-(--muted) select-none">
                    instan.page/
                  </span>
                  <input
                    ref={slugInputRef}
                    type="text"
                    value={slug}
                    onChange={handleSlugChange}
                    placeholder="slug-situs-anda"
                    className={`w-full rounded-2xl border bg-(--surface) py-2.75 pl-23 pr-3 text-sm font-mono text-(--ink) transition-all focus:outline-none ${
                      slugState === "available"
                        ? "border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        : slugState === "unavailable"
                        ? "border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                        : "border-(--line) focus:border-emerald-500"
                    }`}
                    inputMode="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                  />
                </div>

                <div className="min-h-5 pt-1.5">
                  {reason ? (
                    <p className="flex items-start gap-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                      <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" /> {reason}
                    </p>
                  ) : (
                    <p className="text-[11px] leading-5 text-(--muted)">
                      Hanya huruf kecil, angka, dan tanda hubung (-). Contoh: <code className="font-mono">klinik-gigi-permata</code>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 sm:p-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
                Preview URL Publik
              </span>
              <p className="mt-1 break-all text-sm font-mono font-semibold text-emerald-800 dark:text-emerald-200">
                https://instan.page/{slug || "slug-situs"}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2.5 border-t border-(--line) pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-(--line) px-4 py-2.5 text-sm font-semibold text-(--muted) transition hover:bg-(--surface-soft) hover:text-(--ink)"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={slugState !== "available" || !slug}
                onClick={() => setStep("confirm")}
                style={{ background: '#059669', color: '#ffffff' }}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-semibold transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Lanjutkan Konfirmasi</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Confirm */}
        {step === "confirm" && (
          <div className="space-y-4 sm:space-y-5">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 sm:p-4.5">
              <div className="flex items-start gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-300">
                <Rocket className="mt-0.5 h-4 w-4 text-amber-500" />
                <span>Situs Siap Dipublikasikan</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-(--muted)">
                Situs Anda <strong>&quot;{siteTitle}&quot;</strong> akan dapat diakses publik secara online melalui alamat URL berikut.
              </p>
              <div className="mt-3 rounded-2xl border border-amber-500/30 bg-(--surface) px-3 py-2.5 text-sm font-mono font-semibold break-all text-emerald-700 dark:text-emerald-300">
                https://instan.page/{slug}
              </div>
            </div>

            <div className="rounded-2xl border border-(--line) bg-(--surface-soft) p-3.5 text-sm leading-6 text-(--muted)">
              Setelah dipublikasikan, pengunjung internet dapat melihat konten terbaru dari draft situs Anda. Anda dapat melakukan pembaruan konten kapan saja di editor.
            </div>

            {isPublishing && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300" role="status" aria-live="polite">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Memproses publikasi, harap tunggu...</span>
              </div>
            )}

            <div className="flex flex-col-reverse gap-2.5 border-t border-(--line) pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => setStep("edit")}
                disabled={isPublishing}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-(--line) px-4 py-2.5 text-sm font-semibold text-(--muted) transition hover:bg-(--surface-soft) hover:text-(--ink) disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali Edit Slug</span>
              </button>
              <button
                ref={confirmButtonRef}
                type="button"
                onClick={handlePublish}
                disabled={isPublishing}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPublishing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Mempublikasikan...</span>
                  </>
                ) : (
                  <>
                    <span>Ya, Publikasikan Sekarang</span>
                    <Check className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Success */}
        {step === "success" && (
          <div className="space-y-4 py-1 text-center sm:space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 shadow-xs dark:text-emerald-400">
              <Sparkles className="h-7 w-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-(--ink)">
                Selamat! Situs Anda Telah Live
              </h3>
              <p className="text-sm leading-6 text-(--muted)">
                Situs <strong>&quot;{siteTitle}&quot;</strong> sekarang aktif dan siap dikunjungi.
              </p>
            </div>

            <div className="rounded-2xl border border-(--line) bg-(--surface-soft) px-3.5 py-3 text-sm font-mono font-semibold break-all text-(--ink)" role="status" aria-live="polite">
              {publishedUrl || `https://instan.page/${slug}`}
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              URL siap dibagikan dan dapat diakses publik sekarang.
            </div>

            <div className="flex flex-col gap-2.5 border-t border-(--line) pt-4 sm:flex-row sm:items-center sm:justify-center sm:gap-3">
              {publishedUrl && (
                <a
                  href={publishedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <span>Lihat Situs Live</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                ref={successActionRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-(--line) bg-(--surface-soft) px-4 py-2.5 text-sm font-semibold text-(--ink) transition hover:bg-(--line)"
              >
                Tutup Modal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
