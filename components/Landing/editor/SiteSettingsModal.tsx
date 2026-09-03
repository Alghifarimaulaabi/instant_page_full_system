"use client";

import { useState, useEffect, useCallback } from "react";
import {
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
  Save,
  Share2,
  Lightbulb,
  Globe,
  ShieldCheck,
  Trash2,
  Copy,
  ArrowUpRight,
} from "lucide-react";
import Modal from "@/components/ui/Modal";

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

export function cleanWhatsAppDisplayNumber(val?: string | null): string {
  if (!val) return "";
  let digits = val.replace(/\D/g, "");
  if (digits.startsWith("62")) {
    digits = digits.slice(2);
  }
  while (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

export function buildWhatsAppUrl(val?: string | null): string {
  if (!val) return "";
  let digits = val.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("62")) {
    return `https://wa.me/${digits}`;
  }
  while (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits ? `https://wa.me/62${digits}` : "";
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
  const [socialWhatsapp, setSocialWhatsapp] = useState(cleanWhatsAppDisplayNumber(site.socialWhatsapp));
  const [socialInstagram, setSocialInstagram] = useState(site.socialInstagram || "");

  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"seo" | "social" | "domain">("seo");

  // === Custom Domain & Plan State ===
  const [domainInput, setDomainInput] = useState("");
  const [domainData, setDomainData] = useState<any>(null);
  const [domainLoading, setDomainLoading] = useState(false);
  const [domainSaving, setDomainSaving] = useState(false);
  const [domainVerifying, setDomainVerifying] = useState(false);
  const [domainMsg, setDomainMsg] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [userPlanConfig, setUserPlanConfig] = useState<{ customDomainAllowed: boolean; name: string } | null>(null);

  const fetchDomainAndPlan = useCallback(async () => {
    setDomainLoading(true);
    try {
      const [domRes, subRes] = await Promise.all([
        fetch(`/api/sites/${site.id}/domain`),
        fetch(`/api/billing/subscription`),
      ]);
      const domJson = await domRes.json();
      const subJson = await subRes.json();

      if (domRes.ok && domJson.data) {
        setDomainData(domJson.data);
        setDomainInput(domJson.data.domain || "");
      } else {
        setDomainData(null);
        setDomainInput("");
      }

      if (subRes.ok && subJson.data?.plan) {
        setUserPlanConfig({
          customDomainAllowed: !!subJson.data.plan.customDomainAllowed,
          name: subJson.data.plan.name || "Starter",
        });
      } else {
        setUserPlanConfig({ customDomainAllowed: false, name: "Starter" });
      }
    } catch {
      setDomainData(null);
    } finally {
      setDomainLoading(false);
    }
  }, [site.id]);

  useEffect(() => {
    if (open) fetchDomainAndPlan();
  }, [open, fetchDomainAndPlan]);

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
    setSocialWhatsapp(cleanWhatsAppDisplayNumber(site.socialWhatsapp));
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

    const cleanWa = cleanWhatsAppDisplayNumber(socialWhatsapp);
    const normalizedWhatsapp = cleanWa ? `62${cleanWa}` : null;

    try {
      const res = await fetch(`/api/sites/${site.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
          seoKeywords: seoKeywords || null,
          seoOgImage: seoOgImage || null,
          socialWhatsapp: normalizedWhatsapp,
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
    <Modal
      isOpen={open}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <Search className="w-5 h-5 text-emerald-600 shrink-0" />
          Pengaturan Situs &amp; SEO
        </span>
      }
      description={`${site.title} · ${baseUrl}/${site.slug}`}
      maxWidth="2xl"
    >
      {/* Tab Navigation */}
      <div className="-mx-6 -mt-2 px-6 pb-4 border-b border-[var(--line)] flex gap-1 bg-[var(--surface-soft)]">
        <button
          onClick={() => setActiveTab("seo")}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
            activeTab === "seo"
              ? "border-emerald-600 text-emerald-700 bg-[var(--surface)]"
              : "border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>SEO &amp; Metadata</span>
        </button>
        <button
          onClick={() => setActiveTab("social")}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
            activeTab === "social"
              ? "border-emerald-600 text-emerald-700 bg-[var(--surface)]"
              : "border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Media Sosial</span>
        </button>
        <button
          onClick={() => setActiveTab("domain")}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 cursor-pointer ${
            activeTab === "domain"
              ? "border-emerald-600 text-emerald-700 bg-[var(--surface)]"
              : "border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Domain Kustom</span>
        </button>
      </div>

      {/* Content */}
      <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
          {activeTab === "seo" && (
            <>
              {/* SEO Incomplete Warning */}
              {(!seoTitle || !seoDescription) && (
                <div
                  className="flex items-start gap-3 rounded-xl border border-amber-400/50 bg-amber-500/10 px-4 py-3"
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
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    SEO Title
                  </span>
                  <span className={`text-xs font-mono font-semibold ${seoTitle.length > 55 ? "text-amber-600" : "text-[var(--muted)]"}`}>
                    {seoTitle.length}/60
                  </span>
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value.slice(0, 60))}
                  placeholder={site.title}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
                />
                <p className="text-[11px] text-[var(--muted)] font-medium mt-1">
                  Kosongkan untuk menggunakan judul situs: <em>"{site.title}"</em>
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    Meta Description
                  </span>
                  <span className={`text-xs font-mono font-semibold ${seoDescription.length > 145 ? "text-amber-600" : "text-[var(--muted)]"}`}>
                    {seoDescription.length}/160
                  </span>
                </label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value.slice(0, 160))}
                  placeholder="Deskripsi singkat yang muncul di hasil pencarian Google..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)] resize-none"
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
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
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
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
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
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 space-y-1.5">
                <p className="text-xs font-bold text-[var(--ink)] mb-2 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-emerald-600" />
                  Pratinjau di Google Search
                </p>
                <div className="text-[11px] text-emerald-700 font-mono font-semibold">
                  {baseUrl}/{site.slug}
                </div>
                <div className="text-sm font-bold text-blue-700 leading-snug truncate">
                  {displayTitle || "Judul Halaman Anda"}
                </div>
                <div className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2 font-normal">
                  {displayDesc || "Deskripsi halaman akan muncul di sini..."}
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
                    onChange={(e) => setSocialWhatsapp(cleanWhatsAppDisplayNumber(e.target.value))}
                    placeholder="8123456789"
                className="w-full pl-12 pr-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
                  />
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-1">
                  Masukkan nomor tanpa 0 atau +62 (contoh: <strong>8123456789</strong>). Nomor ini digunakan untuk tombol "Hubungi via WhatsApp" di halaman publik.
                </p>
                {socialWhatsapp && (
                  <a
                    href={buildWhatsAppUrl(socialWhatsapp)}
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
                className="w-full pl-8 pr-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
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
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-700 leading-relaxed">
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
                  {/* Domain Gating Warning for Starter Plan */}
                  {userPlanConfig && !userPlanConfig.customDomainAllowed && (
                    <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-2.5">
                      <div className="flex items-start gap-2.5 text-amber-700 dark:text-amber-300">
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold">Fitur Khusus Paket Growth & Pro</h4>
                          <p className="text-[11px] leading-relaxed text-amber-600 dark:text-amber-400">
                            Paket Starter Anda saat ini tidak mendukung fitur Custom Domain. Silakan upgrade ke paket Growth atau Pro untuk menghubungkan domain kustom milik Anda.
                          </p>
                        </div>
                      </div>
                      <a
                        href="/dashboard/billing"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition"
                      >
                        Upgrade Paket Langganan
                      </a>
                    </div>
                  )}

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
                        title={domainInput || "bisnis-saya.com"}
                        disabled={domainData?.status === "active" || (userPlanConfig !== null && !userPlanConfig.customDomainAllowed)}
                        className="flex-1 px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)] disabled:opacity-50"
                      />
                      {domainData?.status !== "active" && (
                        <button
                          onClick={handleSaveDomain}
                          disabled={domainSaving || !domainInput.trim() || (userPlanConfig !== null && !userPlanConfig.customDomainAllowed)}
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
                          <code
                            className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                            title={`${domainData.domain} → cname.instan.page`}
                          >
                            {domainData.domain} → cname.instan.page
                          </code>
                          <button
                            onClick={() => copyToClipboard("cname.instan.page", "cname")}
                            className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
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
                            <code
                              className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                              title={`_instanpage-challenge.${domainData.domain}`}
                            >
                              _instanpage-challenge.{domainData.domain}
                            </code>
                            <button
                              onClick={() => copyToClipboard(`_instanpage-challenge.${domainData.domain}`, "txt-host")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
                            >
                              {copied === "txt-host" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[var(--muted)] w-12 shrink-0">Value:</span>
                            <code
                              className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                              title={domainData.verifyToken}
                            >
                              {domainData.verifyToken}
                            </code>
                            <button
                              onClick={() => copyToClipboard(domainData.verifyToken, "txt-val")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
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
      <div className="-mx-6 -mb-5 px-6 py-4 border-t border-[var(--line)] flex items-center justify-between gap-3 bg-[var(--surface-soft)] mt-5">
        <div className="flex-1">
          {saveStatus === "success" && (
            <span className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Pengaturan berhasil disimpan
            </span>
          )}
          {saveStatus === "error" && (
            <span className="text-xs text-rose-700 font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              {errorMsg}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold text-xs shrink-0 transition cursor-pointer"
          >
            Tutup
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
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
        </div>
      </div>
    </Modal>
  );
}
