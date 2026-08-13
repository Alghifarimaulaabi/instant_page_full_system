"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import useSWR from "swr";

interface UseSettingsProps {
  showToast: (msg: string) => void;
}

export function useSettings({ showToast }: UseSettingsProps) {
  const { data: session } = useSession();

  const { data: userSettings, mutate } = useSWR<{ leadNotifEnabled: boolean }>(
    session?.user ? "/api/user/settings" : null,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [settingsStatus, setSettingsStatus] = useState<string | null>(null);
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [leadNotifEnabled, setLeadNotifEnabled] = useState(true);
  const [notifToggleLoading, setNotifToggleLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setProfileName(session.user.name || "");
      setProfileEmail(session.user.email || "");
    }
  }, [session]);

  useEffect(() => {
    if (userSettings?.leadNotifEnabled !== undefined) {
      setLeadNotifEnabled(userSettings.leadNotifEnabled);
    }
  }, [userSettings]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);
    setSettingsStatus(null);
    try {
      const res = await fetch("/api/user/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSettingsStatus("Kata sandi berhasil diperbarui!");
        setCurrentPassword("");
        setNewPassword("");
        showToast("Kata sandi berhasil diperbarui!");
      } else {
        setSettingsStatus(
          `Gagal: ${data.error?.message || "Gagal memperbarui kata sandi"}`
        );
      }
    } catch (err) {
      setSettingsStatus("Gagal: Terjadi kesalahan koneksi");
    } finally {
      setSettingsLoading(false);
    }
  };

  const handleToggleNotif = async () => {
    setNotifToggleLoading(true);
    const nextState = !leadNotifEnabled;
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadNotifEnabled: nextState }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadNotifEnabled(data.data.leadNotifEnabled);
        mutate(data.data, false);
        showToast(
          data.data.leadNotifEnabled
            ? "Notifikasi lead diaktifkan"
            : "Notifikasi lead dinonaktifkan"
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setNotifToggleLoading(false);
    }
  };

  const handleExportJSON = async () => {
    try {
      const res = await fetch("/api/user/export-data", { method: "POST" });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `pdp-data-${session?.user?.id || "user"}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast("Data pribadi (JSON) berhasil diekspor!");
      } else {
        alert("Gagal mengekspor data.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi saat mengekspor data.");
    }
  };

  const handleExportLeadsCSV = async () => {
    try {
      const res = await fetch("/api/billing/subscription");
      const json = await res.json();
      if (res.ok && json.data?.plan && json.data.plan.leadExportAllowed === false) {
        alert("Fitur Ekspor CSV hanya tersedia untuk paket Growth dan Pro. Silakan upgrade paket langganan Anda.");
        return;
      }
    } catch {
      // Continue to URL if check fails
    }
    window.location.href = "/api/leads?format=csv";
    showToast("Data prospek (CSV) berhasil diekspor!");
  };

  const handleDeleteAccount = async (password: string) => {
    if (!confirm("PERINGATAN SANGAT PENTING: Apakah Anda yakin ingin mengajukan penghapusan akun secara permanen? Seluruh situs dan data Anda akan terhapus selamanya.")) {
      return false;
    }
    try {
      const res = await fetch("/api/user/delete-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmation: true, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("Permohonan penghapusan akun telah dikirim.");
        alert("Permohonan penghapusan akun telah diterima. Akun akan dihapus sesuai ketentuan UU PDP.");
        return true;
      } else {
        alert(`Gagal: ${data.error?.message || "Gagal mengajukan penghapusan akun"}`);
        return false;
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi saat mengajukan penghapusan.");
      return false;
    }
  };

  return {
    profileName,
    profileEmail,
    newPassword, setNewPassword,
    currentPassword, setCurrentPassword,
    settingsStatus,
    settingsLoading,
    leadNotifEnabled,
    notifToggleLoading,
    handleUpdatePassword,
    handleToggleNotif,
    handleExportJSON,
    handleExportLeadsCSV,
    handleDeleteAccount,
  };
}

