"use client";

import { useState, useMemo } from "react";
import useSWR from "swr";
import { AdminSite } from "../_types";

export function useAdminSites() {
  const { data: rawSites, error, isLoading, mutate } = useSWR<AdminSite[]>(
    "/api/admin/sites",
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Suspend modal state
  const [siteToSuspend, setSiteToSuspend] = useState<AdminSite | null>(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Cache purge state
  const [purgeSlug, setPurgeSlug] = useState("");
  const [purgeStatus, setPurgeStatus] = useState<string | null>(null);

  const fetchAdminSites = () => mutate();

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
        mutate();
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
        mutate();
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
        mutate();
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

  const sites = rawSites || [];

  // Filtered sites list using useMemo for performance
  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      const matchesSearch =
        search === "" ||
        site.title.toLowerCase().includes(search.toLowerCase()) ||
        site.slug.toLowerCase().includes(search.toLowerCase()) ||
        site.user.email.toLowerCase().includes(search.toLowerCase()) ||
        (site.user.name && site.user.name.toLowerCase().includes(search.toLowerCase()));

      const matchesStatus =
        statusFilter === "all" || site.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [sites, search, statusFilter]);

  return {
    sites: filteredSites,
    totalCount: sites.length,
    loading: isLoading,
    error: error ? error.message || "Gagal memuat daftar situs admin" : null,
    search, setSearch,
    statusFilter, setStatusFilter,
    siteToSuspend, setSiteToSuspend,
    suspendReason, setSuspendReason,
    actionLoading,
    purgeSlug, setPurgeSlug,
    purgeStatus,
    fetchAdminSites,
    handleSuspend,
    handleUnsuspend,
    handleInstantTakedown,
    handleCachePurge,
  };
}
