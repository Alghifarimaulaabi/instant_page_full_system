"use client";

import { useState, useEffect, useCallback } from "react";
import {
  X,
  Search,
  FileText,
  Tag,
  Image,
  MessageCircle,
  AtSign,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Pencil,
  Save,
  Share2,
  Lightbulb,
  Globe,
  ShieldCheck,
  Trash2,
  Copy,
  ArrowUpRight,
} from "lucide-react";

interface SiteSettingsModalProps {
  site: {
    id: string;
    title: string;
    slug: string;
    seoTitle?: string | null;
    seoDescription?: string | null;
    seoKeywords?: string | null;
    seoOgImage?: string | null;
    socialWhatsapp?: string | null;
    socialInstagram?: string | null;
  };
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export default function SiteSettingsModal({
  site,
  open,
  onClose,
  onSaved,
}: SiteSettingsModalProps) {
  const [seoTitle, setSeoTitle] = useState(site.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(site.seoDescription || "");
  const [seoKeywords, setSeoKeywords] = useState(site.seoKeywords || "");
  const [seoOgImage, setSeoOgImage] = useState(site.seoOgImage || "");
  const [socialWhatsapp, setSocialWhatsapp] = useState(site.socialWhatsapp || "");
  const [socialInstagram, setSocialInstagram] = useState(site.socialInstagram || "");

  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"seo" | "social" | "domain">("seo");

  // === Custom Domain State ===
  const [domainInput, setDomainInput] = useState("");
  const [domainData, setDomainData] = useState<any>(null);
  const [domainLoading, setDomainLoading] = useState(false);
  const [domainSaving, setDomainSaving] = useState(false);
  const [domainVerifying, setDomainVerifying] = useState(false);
  const [domainMsg, setDomainMsg] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchDomain = useCallback(async () => {
    setDomainLoading(true);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain`);
      const json = await res.json();
      if (res.ok && json.data) {
        setDomainData(json.data);
        setDomainInput(json.data.domain || "");
      } else {
        setDomainData(null);
        setDomainInput("");
      }
    } catch {
      setDomainData(null);
    } finally {
      setDomainLoading(false);
    }
  }, [site.id]);

  useEffect(() => {
    if (open) fetchDomain();
  }, [open, fetchDomain]);

  const handleSaveDomain = async () => {
    setDomainSaving(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domainInput.trim().toLowerCase() }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setDomainData(json.data);
        setDomainMsg({ type: "success", text: "Domain berhasil didaftarkan! Silakan konfigurasi DNS lalu klik Verifikasi." });
      } else {
        setDomainMsg({ type: "error", text: json.error?.message || "Gagal menyimpan domain." });
      }
    } catch {
      setDomainMsg({ type: "error", text: "Kesalahan koneksi jaringan." });
    } finally {
      setDomainSaving(false);
    }
  };

  const handleVerifyDomain = async () => {
    setDomainVerifying(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain/verify`, { method: "POST" });
      const json = await res.json();
      if (res.ok && json.data?.verified) {
        setDomainData({ ...domainData, status: "active", verifiedAt: json.data.verifiedAt });
        setDomainMsg({ type: "success", text: "Domain berhasil diverifikasi dan sekarang aktif!" });
      } else if (res.ok && !json.data?.verified) {
        setDomainMsg({ type: "error", text: json.data?.message || "Verifikasi DNS belum berhasil." });
      } else {
        setDomainMsg({ type: "error", text: json.error?.message || "Gagal memverifikasi domain." });
      }
    } catch {
      setDomainMsg({ type: "error", text: "Kesalahan koneksi jaringan." });
    } finally {
      setDomainVerifying(false);
    }
  };

  const handleDeleteDomain = async () => {
    if (!confirm("Yakin ingin menghapus custom domain ini?")) return;
    setDomainSaving(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain`, { method: "DELETE" });
      if (res.ok) {
        setDomainData(null);
        setDomainInput("");
        setDomainMsg({ type: "info", text: "Custom domain telah dihapus." });
      }
    } catch {
      setDomainMsg({ type: "error", text: "Gagal menghapus domain." });
    } finally {
      setDomainSaving(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  // Sync state when site changes
  useEffect(() => {
    setSeoTitle(site.seoTitle || "");
    setSeoDescription(site.seoDescription || "");
    setSeoKeywords(site.seoKeywords || "");
    setSeoOgImage(site.seoOgImage || "");
    setSocialWhatsapp(site.socialWhatsapp || "");
    setSocialInstagram(site.socialInstagram || "");
    setSaveStatus("idle");
    setErrorMsg(null);
  }, [site.id, open]);

  if (!open) return null;

  const displayTitle = seoTitle || site.title;
  const displayDesc = seoDescription || `Landing page resmi ${site.title}. Dibuat dan dipublikasikan dengan InstanPage.`;
  const baseUrl = "instan.page";

  const handleSave = async () => {
    setSaving(true);
    setSaveStatus("idle");
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/sites/${site.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
          seoKeywords: seoKeywords || null,
          seoOgImage: seoOgImage || null,
          socialWhatsapp: socialWhatsapp || null,
          socialInstagram: socialInstagram || null,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setSaveStatus("success");
        onSaved?.();
        setTimeout(() => setSaveStatus("idle"), 3000);
      } else {
        setSaveStatus("error");
        setErrorMsg(json.error?.message || "Gagal menyimpan pengaturan SEO");
      }
    } catch (err: any) {
      setSaveStatus("error");
      setErrorMsg("Kesalahan koneksi jaringan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--line)] flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <Search className="w-5 h-5 text-emerald-500" />
              Pengaturan Situs & SEO
            </h2>
            <p className="text-xs text-[var(--muted)] mt-0.5 truncate max-w-xs">
              {site.title} · <span className="font-mono">{baseUrl}/{site.slug}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pt-4 border-b border-[var(--line)] flex gap-2 shrink-0 bg-[var(--surface-soft)]">
          <button
            onClick={() => setActiveTab("seo")}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === "seo"
                ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-[var(--surface)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>SEO & Metadata</span>
          </button>
          <button
            onClick={() => setActiveTab("social")}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === "social"
                ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-[var(--surface)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Media Sosial</span>
          </button>
          <button
            onClick={() => setActiveTab("domain")}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === "domain"
                ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-[var(--surface)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Domain Kustom</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {activeTab === "seo" && (
            <>
              {/* SEO Incomplete Warning */}
              {(!seoTitle || !seoDescription) && (
                <div
                  className="flex items-start gap-3 rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-500/30 px-4 py-3"
                  role="alert"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                      SEO Belum Lengkap
                    </p>
                    <p className="text-[11px] leading-relaxed text-amber-600 dark:text-amber-400">
                      {!seoTitle && !seoDescription
                        ? "Judul SEO dan Deskripsi Meta belum diisi."
                        : !seoTitle
                        ? "Judul SEO (SEO Title) belum diisi."
                        : "Deskripsi Meta belum diisi."}{" "}
                      Lengkapi agar situs Anda muncul optimal di hasil pencarian Google.
                    </p>
                  </div>
                </div>
              )}

              {/* SEO Title */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-500" />
                    SEO Title
                  </span>
                  <span className={`text-xs font-mono ${seoTitle.length > 55 ? "text-amber-500" : "text-[var(--muted)]"}`}>
                    {seoTitle.length}/60
                  </span>
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value.slice(0, 60))}
                  placeholder={site.title}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)]"
                />
                <p className="text-[11px] text-[var(--muted)] mt-1">
                  Kosongkan untuk menggunakan judul situs: <em>"{site.title}"</em>
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-500" />
                    Meta Description
                  </span>
                  <span className={`text-xs font-mono ${seoDescription.length > 145 ? "text-amber-500" : "text-[var(--muted)]"}`}>
                    {seoDescription.length}/160
                  </span>
                </label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value.slice(0, 160))}
                  placeholder="Deskripsi singkat yang muncul di hasil pencarian Google..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)] resize-none"
                />
              </div>

              {/* Keywords */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-500" />
                    Keywords
                  </span>
                </label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  placeholder="klinik gigi, dokter gigi, scaling gigi, Jakarta..."
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)]"
                />
                <p className="text-[11px] text-[var(--muted)] mt-1">Pisahkan dengan koma. Contoh: restoran, makanan sehat, delivery</p>
              </div>

              {/* OG Image */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5 text-emerald-500" />
                    Open Graph Image (Thumbnail Media Sosial)
                  </span>
                </label>
                <input
                  type="url"
                  value={seoOgImage}
                  onChange={(e) => setSeoOgImage(e.target.value)}
                  placeholder="https://cdn.example.com/thumbnail.jpg"
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)]"
                />
                {seoOgImage && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--surface-soft)] p-2">
                    <img
                      src={seoOgImage}
                      alt="OG Preview"
                      className="w-full h-32 object-cover rounded-lg"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                )}
                <p className="text-[11px] text-[var(--muted)] mt-1">Gambar yang muncul saat link dibagikan di WhatsApp, Facebook, Twitter. Rasio 1200×630px.</p>
              </div>

              {/* Google SERP Preview */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
                <p className="text-xs font-bold text-[var(--muted)] mb-3 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-emerald-500" />
                  Pratinjau di Google Search
                </p>
                <div className="space-y-1">
                  <div className="text-[11px] text-[var(--muted)] font-mono">
                    {baseUrl}/{site.slug}
                  </div>
                  <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 leading-snug truncate">
                    {displayTitle || "Judul Halaman Anda"}
                  </div>
                  <div className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                    {displayDesc || "Deskripsi halaman akan muncul di sini..."}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "social" && (
            <>
              {/* WhatsApp */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                    Nomor WhatsApp Bisnis
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)] font-mono">+62</span>
                  <input
                    type="tel"
                    value={socialWhatsapp}
                    onChange={(e) => setSocialWhatsapp(e.target.value)}
                    placeholder="8123456789"
                    className="w-full pl-12 pr-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)]"
                  />
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-1">Nomor ini digunakan untuk tombol "Hubungi via WhatsApp" di halaman publik.</p>
                {socialWhatsapp && (
                  <a
                    href={`https://wa.me/${socialWhatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Uji link WA
                  </a>
                )}
              </div>

              {/* Instagram */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <AtSign className="w-3.5 h-3.5 text-emerald-500" />
                    Username Instagram
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">@</span>
                  <input
                    type="text"
                    value={socialInstagram}
                    onChange={(e) => setSocialInstagram(e.target.value.replace(/^@/, ""))}
                    placeholder="namausername"
                    className="w-full pl-8 pr-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)]"
                  />
                </div>
                {socialInstagram && (
                  <a
                    href={`https://instagram.com/${socialInstagram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 dark:text-pink-400 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Lihat profil Instagram
                  </a>
                )}
              </div>

              {/* Informasi tambahan */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                <p className="font-bold mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Tips Integration
                </p>
                <p>Data WhatsApp dan Instagram yang Anda isi akan otomatis tersedia di komponen tombol CTA Puck Editor sehingga halaman publik dapat menampilkan link kontak yang benar.</p>
              </div>
            </>
          )}

          {activeTab === "domain" && (
            <>
              {domainLoading ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                </div>
              ) : (
                <>
                  {/* Domain Status Badge */}
                  {domainData && (
                    <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold ${
                      domainData.status === "active"
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300"
                    }`}>
                      {domainData.status === "active" ? (
                        <><ShieldCheck className="w-4 h-4" /> Domain aktif dan terverifikasi</>
                      ) : (
                        <><AlertCircle className="w-4 h-4" /> Menunggu verifikasi DNS</>
                      )}
                    </div>
                  )}

                  {/* Domain Input */}
                  <div>
                    <label className="block mb-1.5">
                      <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-emerald-500" />
                        Custom Domain
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        placeholder="bisnis-saya.com"
                        disabled={domainData?.status === "active"}
                        className="flex-1 px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition placeholder:text-[var(--muted)] disabled:opacity-50"
                      />
                      {domainData?.status !== "active" && (
                        <button
                          onClick={handleSaveDomain}
                          disabled={domainSaving || !domainInput.trim()}
                          className="px-4 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-xs disabled:opacity-60 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          {domainSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                          Simpan
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--muted)] mt-1">Masukkan domain tanpa http:// atau www. Contoh: bisnis-saya.com</p>
                  </div>

                  {/* DNS Instructions */}
                  {domainData && (
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 space-y-4">
                      <p className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        Konfigurasi DNS
                      </p>
                      <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                        Buka panel DNS di penyedia domain Anda dan buat salah satu (atau kedua) record berikut:
                      </p>

                      {/* CNAME Record */}
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-[var(--ink)]">Opsi 1: CNAME Record</p>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] truncate">
                            {domainData.domain} → cname.instan.page
                          </code>
                          <button
                            onClick={() => copyToClipboard("cname.instan.page", "cname")}
                            className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
                            title="Salin"
                          >
                            {copied === "cname" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {/* TXT Record */}
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-[var(--ink)]">Opsi 2: TXT Record (Verifikasi Kepemilikan)</p>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[var(--muted)] w-12 shrink-0">Host:</span>
                            <code className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] truncate">
                              _instanpage-challenge.{domainData.domain}
                            </code>
                            <button
                              onClick={() => copyToClipboard(`_instanpage-challenge.${domainData.domain}`, "txt-host")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
                            >
                              {copied === "txt-host" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[var(--muted)] w-12 shrink-0">Value:</span>
                            <code className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] truncate">
                              {domainData.verifyToken}
                            </code>
                            <button
                              onClick={() => copyToClipboard(domainData.verifyToken, "txt-val")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
                            >
                              {copied === "txt-val" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-2 border-t border-[var(--line)]">
                        <button
                          onClick={handleVerifyDomain}
                          disabled={domainVerifying}
                          className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-xs disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
                        >
                          {domainVerifying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                          Verifikasi Sekarang
                        </button>
                        <button
                          onClick={handleDeleteDomain}
                          disabled={domainSaving}
                          className="px-4 py-2 text-xs font-bold text-rose-600 hover:text-white border border-rose-500/30 hover:bg-rose-600 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus Domain
                        </button>
                        {domainData.status === "active" && (
                          <a
                            href={`https://${domainData.domain}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 border border-emerald-500/30 rounded-xl transition flex items-center gap-1.5 ml-auto"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                            Buka
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Domain messages */}
                  {domainMsg && (
                    <div className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                      domainMsg.type === "success" ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300" :
                      domainMsg.type === "error" ? "bg-rose-500/10 border border-rose-500/20 text-rose-600" :
                      "bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-300"
                    }`}>
                      {domainMsg.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                      {domainMsg.text}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[var(--line)] flex items-center justify-between gap-3 shrink-0 bg-[var(--surface-soft)]">
          <div className="flex-1">
            {saveStatus === "success" && (
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Pengaturan berhasil disimpan
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-xs text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                {errorMsg}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] border border-[var(--line)] hover:bg-[var(--surface-soft)] rounded-xl transition cursor-pointer"
            >
              Tutup
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-xs disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  Simpan Pengaturan
                </>
              )}
            </button>
            <a
              href={`/editor/${site.id}`}
              className="px-4 py-2 text-xs font-bold text-white bg-[var(--ip-primary)] hover:bg-[#0e2b22] rounded-xl transition shadow-xs flex items-center gap-1.5"
            >
              <Pencil className="w-3.5 h-3.5" />
              Buka Editor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
