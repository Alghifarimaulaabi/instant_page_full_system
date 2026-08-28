"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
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
        const errMsg = data.error?.message || "Gagal memperbarui kata sandi";
        setSettingsStatus(`Gagal: ${errMsg}`);
        setSettingsError(true);
        showToast(errMsg);
      }
    } catch {
      setSettingsStatus("Gagal: Terjadi kesalahan koneksi");
      setSettingsError(true);
      showToast("Terjadi kesalahan koneksi");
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
      showToast("Gagal memperbarui pengaturan notifikasi");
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
        showToast("Gagal mengekspor data");
      }
    } catch (err) {
      console.error(err);
      showToast("Terjadi kesalahan koneksi saat mengekspor data");
    }
  };

  const handleExportLeadsCSV = async () => {
    window.location.href = "/api/leads?format=csv";
    showToast("Data prospek (CSV) berhasil diekspor!");
  };

  const handleDeleteAccount = async (password: string) => {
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
        showToast("Akun berhasil dihapus. Mengalihkan ke halaman login...");
        try {
          await signOut({ redirect: true, callbackUrl: "/login?message=Akun+Anda+telah+berhasil+dihapus." });
        } catch {
          window.location.href = "/login?message=Akun+Anda+telah+berhasil+dihapus.";
        }
        return true;
      } else {
        showToast(`Gagal menghapus akun: ${data.error?.message || "Kata sandi salah."}`);
        return false;
      }
    } catch (err) {
      console.error(err);
      showToast("Terjadi kesalahan koneksi saat menghapus akun");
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
