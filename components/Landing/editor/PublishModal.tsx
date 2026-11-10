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
import Modal from "@/components/ui/Modal";

interface PublishModalProps {
  siteId: string;
  siteTitle: string;
  currentSlug: string;
  open: boolean;
  showBrandingMark?: boolean;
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
  showBrandingMark = false,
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
      if (/^[0-9-]+$/.test(targetSlug)) { setSlugState("unavailable"); setReason("Slug harus mengandung minimal satu huruf, tidak boleh hanya angka atau strip saja"); return; }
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

  const modalTitle =
    step === "success"
      ? <span className="flex items-center gap-2"><Globe className="w-5 h-5 text-emerald-600 shrink-0" />Situs Berhasil Dipublikasikan!</span>
      : step === "confirm"
      ? <span className="flex items-center gap-2"><Globe className="w-5 h-5 text-emerald-600 shrink-0" />Konfirmasi Publikasi Situs</span>
      : <span className="flex items-center gap-2"><Globe className="w-5 h-5 text-emerald-600 shrink-0" />Pengaturan Pre-Publish</span>;

  const modalDescription =
    step === "success"
      ? "Situs Anda kini siap dibagikan dan dapat diakses publik."
      : step === "confirm"
      ? "Periksa URL publik sebelum Anda mengirimkan situs ke live."
      : "Tentukan slug publik yang rapi dan mudah diingat.";

  return (
    <Modal
      isOpen={open}
      onClose={isPublishing ? () => {} : onClose}
      title={modalTitle}
      description={modalDescription}
      maxWidth="lg"
      showCloseButton={!isPublishing}
    >

      {/* Error Banner */}
      {publishError && (
        <div
          className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3.5 text-sm text-rose-700"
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
        <div className="space-y-4">
          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                Judul Situs
              </label>
              <div className="truncate rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3.5 py-3 text-sm font-semibold text-[var(--ink)]">
                {siteTitle || "Tanpa Judul"}
              </div>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                  URL / Slug Publik
                </label>
                <div className="flex min-h-6 items-center">
                  {slugState === "checking" && (
                    <span className="flex items-center gap-1 text-xs font-medium text-amber-600">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Memeriksa...
                    </span>
                  )}
                  {slugState === "available" && (
                    <span className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      <Check className="h-3.5 w-3.5" /> Slug tersedia
                    </span>
                  )}
                  {slugState === "unavailable" && (
                    <span className="flex items-center gap-1 rounded-full border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-700">
                      <X className="h-3.5 w-3.5" /> Slug tidak tersedia
                    </span>
                  )}
                </div>
              </div>

              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3 text-xs font-mono text-[var(--muted)] select-none">
                  instan.page/
                </span>
                <input
                  ref={slugInputRef}
                  type="text"
                  value={slug}
                  onChange={handleSlugChange}
                  placeholder="slug-situs-anda"
                  className={`w-full rounded-xl border bg-[var(--surface)] py-2.5 pl-24 pr-3 text-sm font-mono text-[var(--ink)] transition-all focus:outline-none ${
                    slugState === "available"
                      ? "border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      : slugState === "unavailable"
                      ? "border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                      : "border-[var(--line)] focus:border-emerald-500"
                  }`}
                  inputMode="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                />
              </div>

              <div className="min-h-5 pt-1.5">
                {reason ? (
                  <p className="flex items-start gap-1 text-xs font-medium text-rose-700">
                    <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" /> {reason}
                  </p>
                ) : (
                  <p className="text-[11px] leading-5 text-[var(--muted)]">
                    Hanya huruf kecil, angka, dan tanda hubung (-). Contoh: <code className="font-mono">klinik-gigi-permata</code>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">
              Preview URL Publik
            </span>
            <p className="mt-1 break-all text-sm font-mono font-semibold text-emerald-800">
              https://instan.page/{slug || "slug-situs"}
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={slugState !== "available" || !slug}
              onClick={() => setStep("confirm")}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl disabled:cursor-not-allowed disabled:opacity-40 flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition"
            >
              <span>Lanjutkan Konfirmasi</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Confirm */}
      {step === "confirm" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4">
            <div className="flex items-start gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              <Rocket className="mt-0.5 h-4 w-4 text-amber-500" />
              <span>Situs Siap Dipublikasikan</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Situs Anda <strong>&quot;{siteTitle}&quot;</strong> akan dapat diakses publik secara online melalui alamat URL berikut.
            </p>
            <div className="mt-3 rounded-xl border border-amber-500/30 bg-[var(--surface)] px-3 py-2.5 text-sm font-mono font-semibold break-all text-emerald-700">
              https://instan.page/{slug}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3.5 text-sm leading-6 text-[var(--muted)]">
            Setelah dipublikasikan, pengunjung internet dapat melihat konten terbaru dari draft situs Anda. Anda dapat melakukan pembaruan konten kapan saja di editor.
          </div>

          {showBrandingMark && (
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs leading-5 text-emerald-900 dark:text-emerald-200 flex flex-col gap-1.5">
              <p className="font-semibold">
                Mark &ldquo;Made with InstanPage&rdquo; akan tampil di pojok kanan atas untuk Paket Free.
              </p>
              <p className="text-[11px] opacity-90">
                Mark ini tidak dapat dihapus pada paket Free.{" "}
                <a
                  href="/dashboard/billing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:text-emerald-700"
                >
                  Upgrade ke paket berbayar
                </a>{" "}
                untuk menghapus mark branding secara otomatis.
              </p>
            </div>
          )}

          {isPublishing && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-700" role="status" aria-live="polite">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Memproses publikasi, harap tunggu...</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => setStep("edit")}
              disabled={isPublishing}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold shrink-0 transition flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali Edit Slug</span>
            </button>
            <button
              ref={confirmButtonRef}
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition"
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
        <div className="space-y-4 py-1 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-600">
            <Sparkles className="h-7 w-7" />
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-[var(--ink)]">
              Selamat! Situs Anda Telah Live
            </h3>
            <p className="text-sm leading-6 text-[var(--muted)]">
              Situs <strong>&quot;{siteTitle}&quot;</strong> sekarang aktif dan siap dikunjungi.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3.5 py-3 text-sm font-mono font-semibold break-all text-[var(--ink)]" role="status" aria-live="polite">
            {publishedUrl || `https://instan.page/${slug}`}
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-700">
            URL siap dibagikan dan dapat diakses publik sekarang.
          </div>

          <div className="flex flex-col gap-2.5 pt-3 border-t border-[var(--line)] sm:flex-row sm:items-center sm:justify-center sm:gap-3">
            {publishedUrl && (
              <a
                href={publishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition cursor-pointer"
              >
                <span>Lihat Situs Live</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              ref={successActionRef}
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold transition cursor-pointer"
            >
              Tutup Modal
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
