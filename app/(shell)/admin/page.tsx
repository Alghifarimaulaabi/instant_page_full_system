"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Shield,
  ArrowLeft,
  RefreshCw,
  Trash2,
  AlertTriangle,
  Check,
  X,
  Loader2,
  Globe,
  User,
  Activity,
  AlertOctagon,
} from "lucide-react";
import DashboardShell from "@/components/Layouts/DashboardShell";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import LoadingState from "@/components/ui/LoadingState";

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
    if (
      !confirm(
        `PERINGATAN: Lakukan instant takedown pada situs "${slug}"? Situs akan dihapus permanen dan cache dibersihkan!`
      )
    )
      return;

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
        setPurgeStatus(`Cache berhasil dibersihkan untuk target: ${data.data.target}`);
        setPurgeSlug("");
      } else {
        setPurgeStatus(data.error?.message || "Gagal membersihkan cache");
      }
    } catch (err) {
      console.error(err);
      setPurgeStatus("Terjadi kesalahan koneksi");
    }
  };

  if (status === "loading") {
    return <LoadingState label="Memuat Superadmin Panel..." minHeight="min-h-screen" />;
  }

  if (session?.user?.role !== "superadmin") {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="p-5 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 max-w-md text-xs font-bold space-y-1">
          <AlertOctagon className="w-8 h-8 mx-auto text-rose-500 mb-2" />
          <strong className="block text-sm">Akses Ditolak</strong>
          <p className="font-normal text-[var(--muted)]">
            Halaman ini khusus untuk pengguna dengan peran Superadmin.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Dashboard</span>
        </Link>
      </div>
    );
  }

  return (
    <DashboardShell activeView="overview">
      <div className="space-y-8 animate-in fade-in duration-200">
        {/* Admin Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-full border border-amber-500/20 inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              Superadmin Moderation Panel
            </span>
            <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight mt-2">
              Moderasi & Manajemen Situs Global
            </h1>
          </div>

          <Link
            href="/dashboard"
            className="px-4 py-2 border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition inline-flex items-center gap-1.5 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ke Client Dashboard</span>
          </Link>
        </div>

        {/* Cache Purge Section */}
        <section className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-2xl space-y-4 shadow-xs">
          <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-emerald-500" />
            Cache Purge Manual CDN
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Bersihkan cache SSR halaman publik untuk slug tertentu atau seluruh situs publik secara global.
          </p>

          {purgeStatus && (
            <div className="text-xs font-bold p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{purgeStatus}</span>
            </div>
          )}

          <form onSubmit={handleCachePurge} className="flex gap-3 max-w-lg">
            <input
              type="text"
              placeholder="Ketik slug (kosongkan untuk bersihkan semua)"
              value={purgeSlug}
              onChange={(e) => setPurgeSlug(e.target.value)}
              className="flex-1 px-3.5 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 transition"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[var(--ip-primary)] hover:bg-[#0e2b22] text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Purge Cache</span>
            </button>
          </form>
        </section>

        {/* Global Sites List */}
        <section className="space-y-4">
          <h2 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-500" />
            Daftar Seluruh Situs Pengguna ({sites.length})
          </h2>

          {loading ? (
            <LoadingState label="Memuat daftar situs admin..." />
          ) : error ? (
            <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold">
              {error}
            </div>
          ) : sites.length === 0 ? (
            <p className="text-xs text-[var(--muted)]">Belum ada situs terdaftar dalam sistem.</p>
          ) : (
            <div className="overflow-x-auto border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs">
              <table className="w-full text-left border-collapse text-xs text-[var(--ink)]">
                <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                  <tr>
                    <th className="p-4">Situs & Slug</th>
                    <th className="p-4">Pemilik (User)</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Tanggal Diubah</th>
                    <th className="p-4 text-right">Aksi Moderasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {sites.map((site) => (
                    <tr key={site.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                      <td className="p-4">
                        <p className="font-extrabold text-[var(--ink)]">{site.title}</p>
                        <p className="text-[11px] font-mono text-[var(--muted)]">instan.page/{site.slug}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-[var(--ink)]">{site.user.name || "Tanpa Nama"}</p>
                        <p className="text-[11px] text-[var(--muted)]">{site.user.email}</p>
                      </td>
                      <td className="p-4">
                        <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                        {site.suspendedReason && (
                          <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-1 font-semibold">
                            Alasan: {site.suspendedReason}
                          </p>
                        )}
                      </td>
                      <td className="p-4 text-[11px] text-[var(--muted)]">
                        {new Date(site.updatedAt).toLocaleDateString("id-ID")}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {site.status === "suspended" ? (
                            <button
                              onClick={() => handleUnsuspend(site.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 transition cursor-pointer"
                            >
                              Unsuspend
                            </button>
                          ) : (
                            <button
                              onClick={() => setSiteToSuspend(site)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/30 transition cursor-pointer"
                            >
                              Suspend
                            </button>
                          )}

                          <button
                            onClick={() => handleInstantTakedown(site.id, site.slug)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition cursor-pointer"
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
        <Modal
          isOpen={!!siteToSuspend}
          onClose={() => setSiteToSuspend(null)}
          title="Tangguhkan (Suspend) Situs"
          description={`Situs "${siteToSuspend?.title}" akan ditangguhkan dan tidak dapat diakses publik.`}
        >
          <form onSubmit={handleSuspend} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-[var(--ink)] mb-1">Alasan Penangguhan</label>
              <textarea
                required
                rows={3}
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                placeholder="Misal: Pelanggaran syarat & ketentuan konten"
                className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 resize-none"
              />
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setSiteToSuspend(null)}
                className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <AlertOctagon className="w-3.5 h-3.5" />}
                <span>Konfirmasi Suspend</span>
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardShell>
  );
}
