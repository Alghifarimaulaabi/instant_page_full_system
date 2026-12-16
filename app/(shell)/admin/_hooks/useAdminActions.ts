"use client";

import { useState, useEffect } from "react";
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

export function useAdminActions() {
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
    if (status !== "authenticated" || session?.user?.role !== "superadmin") {
      return;
    }
    let cancelled = false;
    fetch("/api/admin/sites")
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (ok && data.success) {
          setSites(data.data || []);
          setError(null);
        } else {
          setError(data.error?.message || "Gagal memuat daftar situs admin");
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError("Terjadi kesalahan koneksi saat memuat situs admin");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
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
      const res = await fetch(`/api/admin/sites/${siteId}/unsuspend`, {
        method: "POST",
      });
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
      const res = await fetch(`/api/admin/sites/${siteId}/takedown`, {
        method: "DELETE",
      });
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

  return {
    session,
    status,
    sites,
    loading,
    error,
    siteToSuspend, setSiteToSuspend,
    suspendReason, setSuspendReason,
    actionLoading,
    purgeSlug, setPurgeSlug,
    purgeStatus,
    handleSuspend,
    handleUnsuspend,
    handleInstantTakedown,
    handleCachePurge,
  };
}
