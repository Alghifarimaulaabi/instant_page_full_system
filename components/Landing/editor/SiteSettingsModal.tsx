"use client";

import { useState, useEffect } from "react";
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
  const [activeTab, setActiveTab] = useState<"seo" | "social">("seo");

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl border border-gray-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-emerald-600" />
              Pengaturan Situs & SEO
            </h2>
            <p className="text-xs text-gray-500 mt-0.5 truncate max-w-xs">
              {site.title} · <span className="font-mono">{baseUrl}/{site.slug}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pt-4 border-b border-gray-100 flex gap-1 shrink-0">
          <button
            onClick={() => setActiveTab("seo")}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition -mb-px ${
              activeTab === "seo"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            🔍 SEO & Metadata
          </button>
          <button
            onClick={() => setActiveTab("social")}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition -mb-px ${
              activeTab === "social"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            📱 Media Sosial
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {activeTab === "seo" && (
            <>
              {/* SEO Title */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    SEO Title
                  </span>
                  <span className={`text-xs font-mono ${seoTitle.length > 55 ? "text-amber-600" : "text-gray-400"}`}>
                    {seoTitle.length}/60
                  </span>
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value.slice(0, 60))}
                  placeholder={site.title}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Kosongkan untuk menggunakan judul situs: <em>"{site.title}"</em>
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    Meta Description
                  </span>
                  <span className={`text-xs font-mono ${seoDescription.length > 145 ? "text-amber-600" : "text-gray-400"}`}>
                    {seoDescription.length}/160
                  </span>
                </label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value.slice(0, 160))}
                  placeholder="Deskripsi singkat yang muncul di hasil pencarian Google..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400 resize-none"
                />
              </div>

              {/* Keywords */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    Keywords
                  </span>
                </label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  placeholder="klinik gigi, dokter gigi, scaling gigi, Jakarta..."
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400"
                />
                <p className="text-xs text-gray-400 mt-1">Pisahkan dengan koma. Contoh: restoran, makanan sehat, delivery</p>
              </div>

              {/* OG Image */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5 text-emerald-600" />
                    Open Graph Image (Thumbnail Media Sosial)
                  </span>
                </label>
                <input
                  type="url"
                  value={seoOgImage}
                  onChange={(e) => setSeoOgImage(e.target.value)}
                  placeholder="https://cdn.example.com/thumbnail.jpg"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400"
                />
                {seoOgImage && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 p-2">
                    <img
                      src={seoOgImage}
                      alt="OG Preview"
                      className="w-full h-32 object-cover rounded-lg"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                )}
                <p className="text-xs text-gray-400 mt-1">Gambar yang muncul saat link dibagikan di WhatsApp, Facebook, Twitter. Rasio 1200×630px.</p>
              </div>

              {/* Google SERP Preview */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-600 mb-3 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5" />
                  Pratinjau di Google Search
                </p>
                <div className="space-y-1">
                  <div className="text-xs text-gray-500 font-mono">
                    {baseUrl}/{site.slug}
                  </div>
                  <div className="text-base font-medium text-[#1a0dab] leading-snug truncate">
                    {displayTitle || "Judul Halaman Anda"}
                  </div>
                  <div className="text-xs text-gray-600 leading-relaxed line-clamp-2">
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
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    Nomor WhatsApp Bisnis
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-mono">+62</span>
                  <input
                    type="tel"
                    value={socialWhatsapp}
                    onChange={(e) => setSocialWhatsapp(e.target.value)}
                    placeholder="8123456789"
                    className="w-full pl-12 pr-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Nomor ini digunakan untuk tombol "Hubungi via WhatsApp" di halaman publik.</p>
                {socialWhatsapp && (
                  <a
                    href={`https://wa.me/${socialWhatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Uji link WA
                  </a>
                )}
              </div>

              {/* Instagram */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <AtSign className="w-3.5 h-3.5 text-emerald-600" />
                    Username Instagram
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400">@</span>
                  <input
                    type="text"
                    value={socialInstagram}
                    onChange={(e) => setSocialInstagram(e.target.value.replace(/^@/, ""))}
                    placeholder="namausername"
                    className="w-full pl-8 pr-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition placeholder-gray-400"
                  />
                </div>
                {socialInstagram && (
                  <a
                    href={`https://instagram.com/${socialInstagram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Lihat profil Instagram
                  </a>
                )}
              </div>

              {/* Informasi tambahan */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-700 leading-relaxed">
                <p className="font-semibold mb-1">💡 Tips</p>
                <p>Data WhatsApp dan Instagram yang Anda isi akan otomatis tersedia di komponen tombol CTA Puck Editor sehingga halaman publik dapat menampilkan link kontak yang benar.</p>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3 shrink-0 bg-gray-50/50">
          {/* Status indicators */}
          <div className="flex-1">
            {saveStatus === "success" && (
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Pengaturan berhasil disimpan
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-xs text-rose-600 font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                {errorMsg}
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl transition"
            >
              Tutup
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-sm disabled:opacity-60 flex items-center gap-1.5"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                "💾 Simpan Pengaturan"
              )}
            </button>
            <a
              href={`/editor/${site.id}`}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#12352A] hover:bg-[#0e2b22] rounded-xl transition shadow-sm flex items-center gap-1.5"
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
