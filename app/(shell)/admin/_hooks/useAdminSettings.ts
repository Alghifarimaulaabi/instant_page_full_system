"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";
import { AdminSettingsData } from "../_types";

export function useAdminSettings() {
  const { data: settingsData, error, isLoading, mutate } = useSWR<AdminSettingsData>(
    "/api/admin/settings",
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  const [maintenanceMode, setMaintenanceMode] = useState(false);

  useEffect(() => {
    if (settingsData?.system?.maintenanceMode !== undefined) {
      setMaintenanceMode(settingsData.system.maintenanceMode);
    }
  }, [settingsData]);

  const toggleMaintenanceMode = () => {
    setMaintenanceMode(!maintenanceMode);
    alert(`Mode Pemeliharaan (Maintenance) telah ${!maintenanceMode ? "Diaktifkan" : "Dinonaktifkan"}`);
  };

  return {
    settingsData: settingsData || null,
    loading: isLoading,
    error: error ? error.message || "Gagal memuat pengaturan admin" : null,
    maintenanceMode,
    toggleMaintenanceMode,
    refreshSettings: () => mutate(),
  };
}
