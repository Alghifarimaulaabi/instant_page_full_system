"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import PublishModal from "@/components/Landing/editor/PublishModal";
import UnpublishModal from "@/components/Landing/editor/UnpublishModal";

interface Site {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal State for Pre-Publishing Site
  const [siteToPublish, setSiteToPublish] = useState<Site | null>(null);

  // Modal State for Unpublishing Site
  const [siteToUnpublish, setSiteToUnpublish] = useState<Site | null>(null);

  // Modal State for New Site Creation
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBusinessType, setNewBusinessType] = useState("klinik-gigi");
  const [newLayout, setNewLayout] = useState("classic");
  const [newTheme, setNewTheme] = useState("forest");
  const [creating, setCreating] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Modal State for Site Deletion
  const [siteToDelete, setSiteToDelete] = useState<Site | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteSite = async () => {
    if (!siteToDelete) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/sites/${siteToDelete.id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSites((prev) => prev.filter((s) => s.id !== siteToDelete.id));
        setSiteToDelete(null);
      } else {
        alert(data.error?.message || "Gagal menghapus situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan saat menghapus situs");
    } finally {
      setDeleting(false);
    }
  };

  // Fetch user sites
  const fetchSites = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/sites");
      const data = await res.json();
      if (res.ok && data.success) {
        setSites(data.data || []);
      } else {
        setError(data.error?.message || "Gagal memuat daftar situs");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat memuat situs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchSites();
    }
  }, [status]);

  const handleCreateSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setModalError(null);

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          businessTypeId: newBusinessType,
          layoutId: newLayout,
          themeId: newTheme,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsModalOpen(false);
        setNewTitle("");
        router.push(`/editor/${data.data.id}`);
      } else {
        setModalError(data.error?.message || "Gagal membuat situs baru");
        setCreating(false);
      }
    } catch (err) {
      console.error(err);
      setModalError("Terjadi kesalahan jaringan saat membuat situs");
      setCreating(false);
    }
  };

  if (status === "loading") {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-sm font-medium"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-muted)" }}
      >
        Memuat sesi...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ip-background)",
        color: "var(--ip-foreground)",
      }}
    >
      {/* Topbar / Shell Header */}
      <header
        className="px-6 py-4 border-b flex items-center justify-between shadow-xs sticky top-0 z-10"
        style={{
          backgroundColor: "var(--ip-surface)",
          borderColor: "var(--ip-border)",
        }}
      >
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            i
          </span>
          <span style={{ color: "var(--ip-primary)" }}>instan</span>
          <span style={{ color: "var(--ip-secondary)" }}>.page</span>
          <span className="text-xs px-2 py-0.5 rounded-md font-semibold bg-emerald-100 text-emerald-800 ml-2">
            Dashboard
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold" style={{ color: "var(--ip-primary)" }}>
              {session?.user?.name || "Pengguna"}
            </p>
            <p className="text-xs" style={{ color: "var(--ip-muted)" }}>
              {session?.user?.email}
            </p>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="px-3.5 py-1.5 rounded-lg border text-xs font-semibold hover:bg-black/5 transition-all cursor-pointer"
            style={{
              borderColor: "var(--ip-border)",
              color: "var(--ip-primary)",
            }}
          >
            Keluar
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto w-full px-6 py-8 flex-1 space-y-8">
        {/* Overview Metrics Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "var(--ip-primary)" }}>
              Kelola Landing Page Anda
            </h1>
            <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
              Buat, sunting, dan publikasikan situs bisnis Anda secara instan.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: "var(--ip-secondary)" }}
          >
            <span className="text-lg leading-none">+</span> Buat Situs Baru
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className="p-5 rounded-xl border shadow-xs"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ip-muted)" }}>
              Total Situs
            </p>
            <p className="text-3xl font-extrabold mt-1" style={{ color: "var(--ip-primary)" }}>
              {sites.length}
            </p>
          </div>

          <div
            className="p-5 rounded-xl border shadow-xs"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ip-muted)" }}>
              Situs Published
            </p>
            <p className="text-3xl font-extrabold mt-1 text-emerald-600">
              {sites.filter((s) => s.status === "published").length}
            </p>
          </div>

          <div
            className="p-5 rounded-xl border shadow-xs"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ip-muted)" }}>
              Draft Aktif
            </p>
            <p className="text-3xl font-extrabold mt-1 text-amber-600">
              {sites.filter((s) => s.status === "draft").length}
            </p>
          </div>
        </div>

        {/* Sites List Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold" style={{ color: "var(--ip-primary)" }}>
            Daftar Situs
          </h2>

          {loading ? (
            <div className="text-center py-12 text-sm" style={{ color: "var(--ip-muted)" }}>
              Memuat daftar situs...
            </div>
          ) : error ? (
            <div
              className="p-4 rounded-xl text-sm border font-medium text-center"
              style={{
                backgroundColor: "rgba(210, 74, 67, 0.08)",
                borderColor: "var(--ip-error)",
                color: "var(--ip-error)",
              }}
            >
              {error}
            </div>
          ) : sites.length === 0 ? (
            /* Empty State */
            <div
              className="p-12 text-center rounded-2xl border border-dashed space-y-4"
              style={{
                backgroundColor: "var(--ip-surface)",
                borderColor: "var(--ip-border)",
              }}
            >
              <div className="text-4xl">🚀</div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg" style={{ color: "var(--ip-primary)" }}>
                  Belum Ada Situs
                </h3>
                <p className="text-sm max-w-sm mx-auto" style={{ color: "var(--ip-muted)" }}>
                  Anda belum memiliki landing page. Mulai buat situs pertama Anda dalam waktu kurang dari 2 menit.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white shadow hover:opacity-95 transition-all cursor-pointer"
                style={{ backgroundColor: "var(--ip-secondary)" }}
              >
                + Buat Situs Pertama
              </button>
            </div>
          ) : (
            /* Sites Cards Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sites.map((site) => (
                <div
                  key={site.id}
                  className="p-6 rounded-2xl border shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
                  style={{
                    backgroundColor: "var(--ip-surface)",
                    borderColor: "var(--ip-border)",
                  }}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                          site.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {site.status}
                      </span>
                      <span className="text-xs font-medium" style={{ color: "var(--ip-muted)" }}>
                        Niche: {site.businessTypeId}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg leading-tight" style={{ color: "var(--ip-primary)" }}>
                      {site.title}
                    </h3>
                    <p className="text-xs font-mono truncate" style={{ color: "var(--ip-muted)" }}>
                      instan.page/{site.slug}
                    </p>
                  </div>

                  <div className="pt-4 border-t flex items-center justify-between" style={{ borderColor: "var(--ip-border)" }}>
                    <span className="text-xs" style={{ color: "var(--ip-muted)" }}>
                      Diubah {new Date(site.updatedAt).toLocaleDateString("id-ID")}
                    </span>

                    <div className="flex gap-2">
                      {site.status === "published" && (
                        <button
                          onClick={() => setSiteToUnpublish(site)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-amber-700 hover:bg-amber-50 border border-amber-200 transition-all cursor-pointer flex items-center gap-1"
                          title="Batalkan Publikasi Situs"
                        >
                          🚫 Unpublish
                        </button>
                      )}
                      <button
                        onClick={() => setSiteToPublish(site)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-sky-700 hover:bg-sky-50 border border-sky-200 transition-all cursor-pointer flex items-center gap-1"
                        title={site.status === "published" ? "Perbarui Publikasi" : "Publikasikan Situs"}
                      >
                        🌐 {site.status === "published" ? "Republish" : "Publish"}
                      </button>
                      <button
                        onClick={() => setSiteToDelete(site)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 transition-all cursor-pointer flex items-center gap-1"
                        title="Hapus Situs"
                      >
                        🗑️ Hapus
                      </button>
                      <a
                        href={`/editor/${site.id}`}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow hover:opacity-95 transition-all flex items-center gap-1"
                        style={{ backgroundColor: "var(--ip-primary)" }}
                      >
                        ✏️ Edit Situs
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal: Buat Situs Baru */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">✨</span>
                <h3 className="text-base font-bold text-gray-900">Buat Situs Landing Page Baru</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer p-1 rounded-lg hover:bg-gray-100 transition-all"
              >
                &times;
              </button>
            </div>

            {modalError && (
              <div className="p-3 rounded-xl text-xs font-semibold bg-red-50 border border-red-200 text-red-700">
                ⚠️ {modalError}
              </div>
            )}

            <form onSubmit={handleCreateSite} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Nama / Judul Situs
                </label>
                <input
                  type="text"
                  required
                  placeholder="mis. Klinik Gigi Permata"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Jenis Usaha (Niche)
                  </label>
                  <select
                    value={newBusinessType}
                    onChange={(e) => setNewBusinessType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white"
                  >
                    <option value="klinik-gigi">Klinik Gigi</option>
                    <option value="salon-kecantikan">Salon Kecantikan</option>
                    <option value="bengkel-mobil">Bengkel Mobil</option>
                    <option value="jasabimbingan">Jasa Bimbingan / Les</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Layout Starter
                  </label>
                  <select
                    value={newLayout}
                    onChange={(e) => setNewLayout(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white"
                  >
                    <option value="classic">Classic Minimalist</option>
                    <option value="modern">Modern Bold</option>
                    <option value="elegant">Elegant Service</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Tema Warna Initial
                </label>
                <select
                  value={newTheme}
                  onChange={(e) => setNewTheme(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white"
                >
                  <option value="forest">Forest Green (Utama)</option>
                  <option value="ocean">Ocean Blue</option>
                  <option value="sunset">Sunset Warm</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#12352A] hover:bg-[#0E2B22] transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {creating ? (
                    <>
                      <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                      Membuat...
                    </>
                  ) : (
                    "Buat & Buka Editor"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Konfirmasi Hapus Situs */}
      {siteToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl font-bold">
                🗑️
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Hapus Situs Ini?</h3>
                <p className="text-xs text-gray-500">Tindakan ini permanen & tidak bisa dibatalkan</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-200">
              Apakah Anda yakin ingin menghapus situs <strong className="text-gray-900">"{siteToDelete.title}"</strong>? Seluruh data draft dan media akan terhapus.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setSiteToDelete(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteSite}
                disabled={deleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {deleting ? "Menghapus..." : "Ya, Hapus Permanen"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Pre-Publish Slug & Konfirmasi */}
      {siteToPublish && (
        <PublishModal
          siteId={siteToPublish.id}
          siteTitle={siteToPublish.title}
          currentSlug={siteToPublish.slug}
          open={!!siteToPublish}
          onClose={() => setSiteToPublish(null)}
          onPublished={(updated) => {
            setSites((prev) =>
              prev.map((s) =>
                s.id === siteToPublish.id
                  ? {
                      ...s,
                      slug: updated.slug,
                      status: updated.status,
                      publishedAt: updated.publishedAt || s.publishedAt,
                    }
                  : s
              )
            );
            setSiteToPublish(null);
          }}
        />
      )}

      {/* Modal: Unpublish Konfirmasi */}
      {siteToUnpublish && (
        <UnpublishModal
          siteId={siteToUnpublish.id}
          siteTitle={siteToUnpublish.title}
          slug={siteToUnpublish.slug}
          open={!!siteToUnpublish}
          onClose={() => setSiteToUnpublish(null)}
          onUnpublished={(updated) => {
            setSites((prev) =>
              prev.map((s) =>
                s.id === siteToUnpublish.id
                  ? {
                      ...s,
                      status: updated.status,
                    }
                  : s
              )
            );
            setSiteToUnpublish(null);
          }}
        />
      )}
    </div>
  );
}
