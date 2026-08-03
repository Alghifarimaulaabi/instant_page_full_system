"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface AdminSite {
  id: string;
  slug: string;
  title: string;
  status: string;
  suspendedReason?: string | null;
  suspendedAt?: string | null;
  businessTypeId: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
    name?: string | null;
  };
}

export default function AdminModerationPage() {
  const { data: session, status } = useSession();

  const [sites, setSites] = useState<AdminSite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Suspend modal state
  const [siteToSuspend, setSiteToSuspend] = useState<AdminSite | null>(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Cache purge state
  const [purgeSlug, setPurgeSlug] = useState("");
  const [purgeStatus, setPurgeStatus] = useState<string | null>(null);

  const fetchAdminSites = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/sites");
      const data = await res.json();
      if (res.ok && data.success) {
        setSites(data.data || []);
      } else {
        setError(data.error?.message || "Gagal memuat daftar situs admin");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat memuat situs admin");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "superadmin") {
      fetchAdminSites();
    }
  }, [status, session]);

  const handleSuspend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteToSuspend) return;
    setActionLoading(true);

    try {
      const res = await fetch(`/api/admin/sites/${siteToSuspend.id}/suspend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: suspendReason }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSiteToSuspend(null);
        setSuspendReason("");
        fetchAdminSites();
      } else {
        alert(data.error?.message || "Gagal menangguhkan situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnsuspend = async (siteId: string) => {
    if (!confirm("Batalkan penangguhan situs ini?")) return;
    try {
      const res = await fetch(`/api/admin/sites/${siteId}/unsuspend`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchAdminSites();
      } else {
        alert(data.error?.message || "Gagal membatalkan penangguhan");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInstantTakedown = async (siteId: string, slug: string) => {
    if (!confirm(`PERINGATAN: Lakukan instant takedown pada situs "${slug}"? Situs akan dihapus permanen dan cache dibersihkan!`)) return;

    try {
      const res = await fetch(`/api/admin/sites/${siteId}/takedown`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchAdminSites();
      } else {
        alert(data.error?.message || "Gagal takedown situs");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCachePurge = async (e: React.FormEvent) => {
    e.preventDefault();
    setPurgeStatus(null);

    try {
      const res = await fetch("/api/admin/cache-purge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: purgeSlug.trim() || undefined }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setPurgeStatus(`✔ Cache berhasil dibersihkan untuk target: ${data.data.target}`);
        setPurgeSlug("");
      } else {
        setPurgeStatus(`❌ ${data.error?.message || "Gagal membersihkan cache"}`);
      }
    } catch (err) {
      console.error(err);
      setPurgeStatus("❌ Terjadi kesalahan koneksi");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm font-medium">
        Memuat Superadmin Panel...
      </div>
    );
  }

  if (session?.user?.role !== "superadmin") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="p-4 rounded-xl border border-red-300 bg-red-50 text-red-700 max-w-md">
          <strong>Akses Ditolak:</strong> Halaman ini khusus untuk pengguna dengan peran Superadmin.
        </div>
        <Link href="/dashboard" className="px-4 py-2 bg-emerald-900 text-white font-bold text-sm rounded-lg">
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-8">
      {/* Admin Top Header */}
      <header className="flex justify-between items-center pb-4 border-b">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
            Superadmin Moderation Panel
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Moderasi & Manajemen Situs Global</h1>
        </div>

        <Link
          href="/dashboard"
          className="px-4 py-2 border rounded-lg text-xs font-bold text-slate-700 bg-white hover:bg-slate-100"
        >
          &larr; Ke Client Dashboard
        </Link>
      </header>

      {/* Cache Purge Section */}
      <section className="p-6 bg-white border rounded-2xl space-y-3 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">Cache Purge Manual</h2>
        <p className="text-xs text-slate-500">
          Bersihkan cache SSR halaman publik untuk slug tertentu atau seluruh situs publik.
        </p>

        {purgeStatus && <p className="text-xs font-semibold p-2 bg-slate-100 rounded">{purgeStatus}</p>}

        <form onSubmit={handleCachePurge} className="flex gap-3 max-w-lg">
          <input
            type="text"
            placeholder="Ketik slug (kosongkan untuk bersihkan semua)"
            value={purgeSlug}
            onChange={(e) => setPurgeSlug(e.target.value)}
            className="flex-1 px-3 py-2 border rounded-lg text-sm"
          />
          <button type="submit" className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800">
            Purge Cache
          </button>
        </form>
      </section>

      {/* Global Sites List */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Daftar Seluruh Situs Pengguna ({sites.length})</h2>

        {loading ? (
          <p className="text-sm text-slate-500">Memuat daftar situs admin...</p>
        ) : error ? (
          <p className="text-sm text-red-600 font-medium">{error}</p>
        ) : sites.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada situs terdaftar dalam sistem.</p>
        ) : (
          <div className="overflow-x-auto border rounded-2xl bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-100 border-b text-slate-600 text-xs font-bold uppercase">
                <tr>
                  <th className="p-4">Situs & Slug</th>
                  <th className="p-4">Pemilik (User)</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Tanggal Diubah</th>
                  <th className="p-4">Aksi Moderasi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sites.map((site) => (
                  <tr key={site.id} className="hover:bg-slate-50">
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{site.title}</p>
                      <p className="text-xs font-mono text-slate-500">instan.page/{site.slug}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">{site.user.name || "Tanpa Nama"}</p>
                      <p className="text-xs text-slate-500">{site.user.email}</p>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                          site.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : site.status === "suspended"
                            ? "bg-red-100 text-red-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {site.status}
                      </span>
                      {site.suspendedReason && (
                        <p className="text-xs text-red-600 mt-1">Alasan: {site.suspendedReason}</p>
                      )}
                    </td>
                    <td className="p-4 text-xs text-slate-500">
                      {new Date(site.updatedAt).toLocaleDateString("id-ID")}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {site.status === "suspended" ? (
                          <button
                            onClick={() => handleUnsuspend(site.id)}
                            className="px-3 py-1 rounded text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-300"
                          >
                            Unsuspend
                          </button>
                        ) : (
                          <button
                            onClick={() => setSiteToSuspend(site)}
                            className="px-3 py-1 rounded text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300"
                          >
                            Suspend
                          </button>
                        )}

                        <button
                          onClick={() => handleInstantTakedown(site.id, site.slug)}
                          className="px-3 py-1 rounded text-xs font-bold text-white bg-red-600 hover:bg-red-700"
                        >
                          Takedown
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Suspend Modal */}
      {siteToSuspend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md p-6 rounded-2xl bg-white border shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-red-600">Tangguhkan (Suspend) Situs</h2>
            <p className="text-xs text-slate-600">
              Situs <strong>{siteToSuspend.title}</strong> akan ditangguhkan dan tidak dapat diakses publik.
            </p>
            <form onSubmit={handleSuspend} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Alasan Penangguhan</label>
                <textarea
                  required
                  rows={3}
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                  placeholder="Misal: Pelanggaran syarat & ketentuan konten"
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSiteToSuspend(null)}
                  className="px-3 py-1.5 text-xs border rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-red-600 rounded-lg hover:bg-red-700"
                >
                  {actionLoading ? "Memproses..." : "Konfirmasi Suspend"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
