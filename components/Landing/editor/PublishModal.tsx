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

  const formatSlug = (value: string) =>
    value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");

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

  useEffect(() => {
    if (open) {
      const initial = currentSlug || "";
      setSlug(initial);
      setStep("edit");
      setPublishError(null);
      setPublishedUrl(null);
      if (initial && initial.length >= 3) { setSlugState("available"); setReason(null); }
      else { setSlugState("idle"); setReason(null); }
    }
  }, [open, currentSlug]);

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
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backgroundColor: "rgba(15,23,42,0.65)", backdropFilter: "blur(4px)" }}>
      <div style={modal}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.75rem", borderBottom: "1px solid #f3f4f6", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🌐</span>
            <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "#111827", margin: 0 }}>
              {step === "success" ? "Situs Berhasil Dipublikasikan!" : step === "confirm" ? "Konfirmasi Publikasi Situs" : "Pengaturan Pre-Publish"}
            </h2>
          </div>
          <button onClick={onClose} disabled={isPublishing} style={{ color: "#9ca3af", fontWeight: 700, fontSize: "1.25rem", cursor: "pointer", padding: "4px 8px", borderRadius: "8px", border: "none", background: "transparent" }}>
            &times;
          </button>
        </div>

        {/* Error Banner */}
        {publishError && (
          <div style={{ padding: "10px 14px", borderRadius: "10px", fontSize: "12px", fontWeight: 600, backgroundColor: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
            <span>⚠️</span><span>{publishError}</span>
          </div>
        )}

        {/* STEP 1: Edit Slug */}
        {step === "edit" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4b5563", marginBottom: "6px" }}>Judul Situs</label>
              <div style={{ padding: "10px 14px", backgroundColor: "#f9fafb", borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "14px", fontWeight: 600, color: "#1f2937" }}>
                {siteTitle || "Tanpa Judul"}
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4b5563" }}>URL / Slug Publik</label>
                {slugState === "checking" && <span style={{ fontSize: "12px", color: "#d97706" }}>Memeriksa...</span>}
                {slugState === "available" && <span style={{ fontSize: "12px", color: "#059669", fontWeight: 700, backgroundColor: "#ecfdf5", padding: "2px 8px", borderRadius: "9999px", border: "1px solid #a7f3d0" }}>✓ Slug tersedia</span>}
                {slugState === "unavailable" && <span style={{ fontSize: "12px", color: "#dc2626", fontWeight: 700, backgroundColor: "#fef2f2", padding: "2px 8px", borderRadius: "9999px", border: "1px solid #fecaca" }}>✕ Tidak tersedia</span>}
              </div>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "12px", fontFamily: "monospace", color: "#9ca3af", pointerEvents: "none" }}>instan.page/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={handleSlugChange}
                  placeholder="slug-situs-anda"
                  style={{ width: "100%", paddingLeft: "92px", paddingRight: "12px", paddingTop: "10px", paddingBottom: "10px", borderRadius: "10px", border: `1px solid ${slugState === "available" ? "#10b981" : slugState === "unavailable" ? "#ef4444" : "#d1d5db"}`, fontSize: "14px", fontFamily: "monospace", outline: "none", boxSizing: "border-box", backgroundColor: "#fff", color: "#111827" }}
                />
              </div>
              {reason
                ? <p style={{ fontSize: "12px", color: "#dc2626", margin: "6px 0 0" }}>⚠️ {reason}</p>
                : <p style={{ fontSize: "11px", color: "#6b7280", margin: "6px 0 0" }}>Hanya huruf kecil, angka, dan tanda hubung (-). Contoh: klinik-gigi-permata</p>
              }
            </div>
            <div style={{ padding: "12px 14px", backgroundColor: "#ecfdf5", borderRadius: "10px", border: "1px solid #d1fae5" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#065f46", textTransform: "uppercase" }}>Preview URL Publik:</span>
              <p style={{ fontSize: "12px", fontFamily: "monospace", color: "#064e3b", fontWeight: 600, margin: "4px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>https://instan.page/{slug || "slug-situs"}</p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", paddingTop: "12px", borderTop: "1px solid #f3f4f6" }}>
              <button type="button" onClick={onClose} style={{ ...btn("secondary"), border: "1px solid #e5e7eb" }}>Batal</button>
              <button type="button" disabled={slugState !== "available" || !slug} onClick={() => setStep("confirm")} style={btn(slugState !== "available" || !slug ? "disabled" : "primary")}>
                Lanjutkan Konfirmasi →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Confirm */}
        {step === "confirm" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "#fffbeb", borderRadius: "1rem", border: "1px solid #fde68a" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#92400e", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>
                <span>🚀</span><span>Situs Siap Dipublikasikan</span>
              </div>
              <p style={{ fontSize: "12px", color: "#92400e", lineHeight: 1.6, margin: 0 }}>
                Situs Anda <strong>&quot;{siteTitle}&quot;</strong> akan dapat diakses publik melalui:
              </p>
              <div style={{ padding: "8px 12px", backgroundColor: "#fff", borderRadius: "8px", border: "1px solid #fde68a", fontSize: "12px", fontFamily: "monospace", fontWeight: 700, color: "#065f46", marginTop: "8px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                https://instan.page/{slug}
              </div>
            </div>
            <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: 1.6, margin: 0 }}>
              Setelah dipublikasikan, pengunjung internet dapat melihat konten terbaru dari draft situs Anda.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", paddingTop: "12px", borderTop: "1px solid #f3f4f6" }}>
              <button type="button" onClick={() => setStep("edit")} disabled={isPublishing} style={{ ...btn("secondary"), border: "1px solid #e5e7eb" }}>← Kembali</button>
              <button type="button" onClick={handlePublish} disabled={isPublishing} style={btn(isPublishing ? "disabled" : "danger")}>
                {isPublishing ? "Mempublikasikan..." : "Ya, Publikasikan Sekarang ✓"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Success */}
        {step === "success" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", paddingTop: "0.5rem" }}>
            <div style={{ width: "56px", height: "56px", backgroundColor: "#d1fae5", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px" }}>🎉</div>
            <div style={{ textAlign: "center" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>Selamat! Situs Anda Telah Live</h3>
              <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>Situs <strong>&quot;{siteTitle}&quot;</strong> sekarang aktif dan siap dikunjungi.</p>
            </div>
            <div style={{ padding: "10px 14px", backgroundColor: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "12px", fontFamily: "monospace", fontWeight: 600, color: "#1f2937", width: "100%", textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {publishedUrl || `https://instan.page/${slug}`}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {publishedUrl && (
                <a href={publishedUrl} target="_blank" rel="noopener noreferrer" style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "12px", fontWeight: 700, color: "#fff", backgroundColor: "#059669", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                  Lihat Situs Live ↗
                </a>
              )}
              <button type="button" onClick={onClose} style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "12px", fontWeight: 600, color: "#374151", backgroundColor: "#f3f4f6", border: "none", cursor: "pointer" }}>
                Tutup Modal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
