"use client";

import useSWR from "swr";
import { AdminStats, AdminLog } from "../_types";

interface AdminOverviewData {
  stats: AdminStats;
  recentLogs: AdminLog[];
}

export function useAdminOverview() {
  const { data, error, isLoading, mutate } = useSWR<AdminOverviewData>(
    "/api/admin/stats",
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  return {
    stats: data?.stats || null,
    recentLogs: data?.recentLogs || [],
    loading: isLoading,
    error: error ? error.message || "Gagal memuat statistik admin" : null,
    refreshOverview: () => mutate(),
  };
}
