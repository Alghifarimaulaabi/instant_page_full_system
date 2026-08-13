"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import useSWR from "swr";

interface UserSettings {
  leadNotifEnabled: boolean;
  hasPassword: boolean;
  authProviders: string[];
  deletionRequestedAt: string | null;
  name: string | null;
  email: string;
}

interface UseSettingsProps {
  showToast: (msg: string) => void;
}

export function useSettings({ showToast }: UseSettingsProps) {
  const { data: session, update: updateSession } = useSession();

  const { data: userSettings, mutate } = useSWR<UserSettings>(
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
  const [settingsError, setSettingsError] = useState(false);
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [nameLoading, setNameLoading] = useState(false);
  const [leadNotifEnabled, setLeadNotifEnabled] = useState(true);
  const [notifToggleLoading, setNotifToggleLoading] = useState(false);
  const [hasPassword, setHasPassword] = useState(true);
  const [authProviders, setAuthProviders] = useState<string[]>([]);
  const [deletionRequestedAt, setDeletionRequestedAt] = useState<string | null>(null);

  const isOAuthUser = authProviders.includes("google") && !hasPassword;

  useEffect(() => {
    if (session?.user) {
      setProfileEmail(session.user.email || "");
      if (!userSettings?.name) {
        setProfileName(session.user.name || "");
      }
    }
  }, [session, userSettings?.name]);

  useEffect(() => {
    if (userSettings) {
      if (userSettings.name) setProfileName(userSettings.name);
      if (userSettings.leadNotifEnabled !== undefined) {
        setLeadNotifEnabled(userSettings.leadNotifEnabled);
      }
      setHasPassword(userSettings.hasPassword);
      setAuthProviders(userSettings.authProviders || []);
      setDeletionRequestedAt(userSettings.deletionRequestedAt);
    }
  }, [userSettings]);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = profileName.trim();
    if (!trimmed) {
      showToast("Nama tidak boleh kosong");
      return;
    }

    setNameLoading(true);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProfileName(data.data.name);
        mutate(data.data, false);
        await updateSession({ name: data.data.name });
        showToast("Nama berhasil diperbarui!");
      } else {
        showToast(data.error?.message || "Gagal memperbarui nama");
      }
    } catch {
      showToast("Terjadi kesalahan koneksi");
    } finally {
      setNameLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);
    setSettingsStatus(null);
    setSettingsError(false);

    const isGoogleAccount = authProviders.includes("google");
    const needsCurrentPassword = !isGoogleAccount || hasPassword;

    try {
      const body: { newPassword: string; currentPassword?: string } = { newPassword };

      if (needsCurrentPassword) {
        if (!currentPassword) {
          setSettingsStatus("Gagal: Password lama wajib diisi");
          setSettingsError(true);
          setSettingsLoading(false);
          return;
        }
        body.currentPassword = currentPassword;
      }

      const res = await fetch("/api/user/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const msg =
          isGoogleAccount && !hasPassword
            ? "Kata sandi email berhasil diatur!"
            : "Kata sandi berhasil diperbarui!";
        setSettingsStatus(msg);
        setSettingsError(false);
        setCurrentPassword("");
        setNewPassword("");
        setHasPassword(true);
        mutate();
        showToast(msg);
      } else {
        setSettingsStatus(`Gagal: ${data.error?.message || "Gagal memperbarui kata sandi"}`);
        setSettingsError(true);
      }
    } catch {
      setSettingsStatus("Gagal: Terjadi kesalahan koneksi");
      setSettingsError(true);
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
    window.location.href = "/api/leads?format=csv";
    showToast("Data prospek (CSV) berhasil diekspor!");
  };

  const handleDeleteAccount = async (password: string) => {
    if (
      !confirm(
        "PERINGATAN SANGAT PENTING: Apakah Anda yakin ingin mengajukan penghapusan akun secara permanen? Seluruh situs dan data Anda akan terhapus selamanya."
      )
    ) {
      return false;
    }
    try {
      const body: { confirmation: boolean; password?: string } = { confirmation: true };
      if (hasPassword) {
        body.password = password;
      }

      const res = await fetch("/api/user/delete-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setDeletionRequestedAt(data.data.deletionRequestedAt);
        mutate();
        showToast("Permohonan penghapusan akun telah dikirim.");
        alert(
          "Permohonan penghapusan akun telah diterima. Akun akan dihapus sesuai ketentuan UU PDP."
        );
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
    setProfileName,
    profileEmail,
    newPassword,
    setNewPassword,
    currentPassword,
    setCurrentPassword,
    settingsStatus,
    settingsError,
    settingsLoading,
    nameLoading,
    leadNotifEnabled,
    notifToggleLoading,
    hasPassword,
    isOAuthUser,
    authProviders,
    deletionRequestedAt,
    handleUpdateName,
    handleUpdatePassword,
    handleToggleNotif,
    handleExportJSON,
    handleExportLeadsCSV,
    handleDeleteAccount,
  };
}
