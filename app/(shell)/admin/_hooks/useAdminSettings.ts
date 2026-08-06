"use client";

import { useState, useEffect } from "react";
import { AdminSettingsData } from "../_types";

export function useAdminSettings() {
  const [settingsData, setSettingsData] = useState<AdminSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      if (res.ok && data.success) {
        setSettingsData(data.data);
        setMaintenanceMode(data.data.system.maintenanceMode);
      } else {
        setError(data.error?.message || "Gagal memuat pengaturan admin");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan jaringan saat memuat pengaturan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const toggleMaintenanceMode = () => {
    setMaintenanceMode(!maintenanceMode);
    alert(`Mode Pemeliharaan (Maintenance) telah ${!maintenanceMode ? "Diaktifkan" : "Dinonaktifkan"}`);
  };

  return {
    settingsData,
    loading,
    error,
    maintenanceMode,
    toggleMaintenanceMode,
    refreshSettings: fetchSettings,
  };
}
