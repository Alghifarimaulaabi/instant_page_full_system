"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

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
      if (!targetSlug) {
        setSlugState("unavailable");
        setReason("Slug tidak boleh kosong");
        return;
      }

      if (targetSlug.length < 3) {
        setSlugState("unavailable");
        setReason("Slug minimal 3 karakter");
        return;
      }

      if (targetSlug.length > 63) {
        setSlugState("unavailable");
        setReason("Slug maksimal 63 karakter");
        return;
      }

      if (!SLUG_REGEX.test(targetSlug)) {
        setSlugState("unavailable");
        setReason("Slug hanya boleh huruf kecil, angka, dan strip (tidak boleh diawali/diakhiri strip)");
        return;
      }

      // If user hasn't changed the slug from original, it's valid for this site
      if (targetSlug === currentSlug) {
        setSlugState("available");
        setReason(null);
        return;
      }

      setSlugState("checking");
      setReason(null);

      try {
        const res = await fetch(
          `/api/sites/check-slug?slug=${encodeURIComponent(targetSlug)}&siteId=${encodeURIComponent(siteId)}`
        );
        const json = await res.json();

        if (res.ok && json.success) {
          if (json.data.available) {
            setSlugState("available");
            setReason(null);
          } else {
            setSlugState("unavailable");
            setReason(json.data.reason || "Slug sudah digunakan");
          }
        } else {
          setSlugState("unavailable");
          setReason(json.error?.message || "Gagal memeriksa slug");
        }
      } catch (err) {
        console.error("Error checking slug:", err);
        setSlugState("unavailable");
        setReason("Kesalahan koneksi saat memeriksa slug");
      }
    },
    [siteId, currentSlug]
  );

  // Sync initial slug when modal opens
  useEffect(() => {
    if (open) {
      const initial = currentSlug || "";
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
    }
  }, [open, currentSlug]);

  // Handle slug text input change with debounce
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatSlug(e.target.value);
    setSlug(formatted);
    setPublishError(null);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    setSlugState("checking");
    debounceTimerRef.current = setTimeout(() => {
      checkSlugAvailability(formatted);
    }, 400);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Perform actual publishing API call
  const handlePublish = async () => {
    setIsPublishing(true);
    setPublishError(null);

    try {
      // Primary route for Task 4.3: POST /api/sites/:id/publish
      let res = await fetch(`/api/sites/${siteId}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      // Fallback if POST /api/sites/:id/publish route does not exist yet (404)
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
        onPublished({
          slug: finalSlug,
          status: "published",
          publishedAt: json.data?.publishedAt || new Date().toISOString(),
        });
      } else {
        setPublishError(json.error?.message || "Gagal mempublikasikan situs. Silakan coba lagi.");
      }
    } catch (err) {
      console.error("Publish error:", err);
      setPublishError("Terjadi kesalahan jaringan saat mempublikasikan situs.");
    } finally {
      setIsPublishing(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg p-6 rounded-2xl shadow-2xl border space-y-6 bg-white animate-in zoom-in-95 duration-150"
        style={{
          backgroundColor: "var(--ip-surface, #ffffff)",
          borderColor: "var(--ip-border, #e5e7eb)",
        }}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌐</span>
            <h2 className="text-lg font-bold text-gray-900">
              {step === "success"
                ? "Situs Berhasil Dipublikasikan!"
                : step === "confirm"
                ? "Konfirmasi Publikasi Situs"
                : "Pengaturan Pre-Publish"}
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={isPublishing}
            className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer p-1 rounded-lg hover:bg-gray-100 transition-all"
          >
            &times;
          </button>
        </div>

        {/* Global Publish Error Banner */}
        {publishError && (
          <div className="p-3.5 rounded-xl text-xs font-semibold bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
            <span>⚠️</span>
            <span>{publishError}</span>
          </div>
        )}

        {/* STEP 1: Edit Slug Form */}
        {step === "edit" && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Judul Situs
              </label>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 truncate">
                {siteTitle || "Tanpa Judul"}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600">
                  URL / Slug Publik
                </label>
                {slugState === "checking" && (
                  <span className="text-xs text-amber-600 font-medium flex items-center gap-1">
                    <span className="animate-spin inline-block w-3 h-3 border-2 border-amber-600 border-t-transparent rounded-full" />
                    Memeriksa...
                  </span>
                )}
                {slugState === "available" && (
                  <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    ✓ Slug tersedia
                  </span>
                )}
                {slugState === "unavailable" && (
                  <span className="text-xs text-red-600 font-bold flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                    ✕ Slug tidak tersedia
                  </span>
                )}
              </div>

              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs font-mono text-gray-400 select-none">
                  instan.page/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={handleSlugChange}
                  placeholder="slug-situs-anda"
                  className={`w-full pl-[92px] pr-3 py-2.5 rounded-xl border text-sm font-mono focus:outline-none transition-all ${
                    slugState === "available"
                      ? "border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                      : slugState === "unavailable"
                      ? "border-red-500 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-emerald-600"
                  }`}
                />
              </div>

              {/* Validation helper / error message */}
              {reason ? (
                <p className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {reason}
                </p>
              ) : (
                <p className="text-[11px] text-gray-500 mt-1.5">
                  Hanya huruf kecil, angka, dan tanda hubung (-). Contoh: <code>klinik-gigi-permata</code>
                </p>
              )}
            </div>

            {/* Live Preview Card */}
            <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
                Preview URL Publik:
              </span>
              <p className="text-xs font-mono text-emerald-900 font-semibold truncate">
                https://instan.page/{slug || "slug-situs"}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-all cursor-pointer border border-gray-200"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={slugState !== "available" || !slug}
                onClick={() => setStep("confirm")}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#12352A] hover:bg-[#0E2B22] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm cursor-pointer flex items-center gap-1.5"
              >
                <span>Lanjutkan Konfirmasi</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Confirmation Dialog */}
        {step === "confirm" && (
          <div className="space-y-5">
            <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <span>🚀</span>
                <span>Situs Siap Dipublikasikan</span>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                Situs Anda <strong>"{siteTitle}"</strong> akan dapat diakses publik secara online melalui alamat URL:
              </p>
              <div className="p-2.5 bg-white rounded-xl border border-amber-200 text-xs font-mono font-bold text-emerald-900 truncate">
                https://instan.page/{slug}
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              Setelah dipublikasikan, pengunjung internet dapat melihat konten terbaru dari draft situs Anda. Anda dapat melakukan pembaruan konten kapan saja di editor.
            </p>

            {/* Confirmation Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setStep("edit")}
                disabled={isPublishing}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-all cursor-pointer border border-gray-200"
              >
                &larr; Kembali Edit Slug
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={isPublishing}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all disabled:opacity-50 shadow-sm cursor-pointer flex items-center gap-2"
              >
                {isPublishing ? (
                  <>
                    <span className="animate-spin w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full" />
                    <span>Mempublikasikan...</span>
                  </>
                ) : (
                  <>
                    <span>Ya, Publikasikan Sekarang</span>
                    <span>✓</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Success View */}
        {step === "success" && (
          <div className="space-y-5 text-center py-2">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-2xl mx-auto font-bold shadow-xs">
              🎉
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-1">
                Selamat! Situs Anda Telah Live
              </h3>
              <p className="text-xs text-gray-500">
                Situs <strong>"{siteTitle}"</strong> sekarang aktif dan siap dikunjungi.
              </p>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs font-mono font-semibold text-gray-800 truncate">
              {publishedUrl || `https://instan.page/${slug}`}
            </div>

            <div className="flex items-center justify-center gap-3 pt-3">
              {publishedUrl && (
                <a
                  href={publishedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-xs flex items-center gap-1.5"
                >
                  <span>Lihat Situs Live</span>
                  <span>↗</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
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
