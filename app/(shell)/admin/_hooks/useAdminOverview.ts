"use client";

import { useState, useEffect } from "react";
import { AdminStats, AdminLog } from "../_types";

export function useAdminOverview() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentLogs, setRecentLogs] = useState<AdminLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (res.ok && data.success) {
        setStats(data.data.stats);
        setRecentLogs(data.data.recentLogs || []);
      } else {
        setError(data.error?.message || "Gagal memuat statistik admin");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat memuat data overview");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  return {
    stats,
    recentLogs,
    loading,
    error,
    refreshOverview: fetchOverview,
  };
}
