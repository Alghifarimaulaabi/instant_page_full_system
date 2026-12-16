"use client";

import { useState } from "react";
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

  const [maintenanceOverride, setMaintenanceOverride] = useState<boolean | null>(null);
  const maintenanceMode = maintenanceOverride ?? settingsData?.system?.maintenanceMode ?? false;

  const toggleMaintenanceMode = () => {
    const nextValue = !maintenanceMode;
    setMaintenanceOverride(nextValue);
    alert(t("maintenanceChanged", { status: nextValue ? t("enabled") : t("disabled") }));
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
