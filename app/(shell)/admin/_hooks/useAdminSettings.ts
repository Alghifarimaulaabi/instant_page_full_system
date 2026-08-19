"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { AdminSettingsData } from "../_types";

export function useAdminSettings() {
  const t = useTranslations("Admin");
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
    alert(t("maintenanceChanged", { status: !maintenanceMode ? t("enabled") : t("disabled") }));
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
