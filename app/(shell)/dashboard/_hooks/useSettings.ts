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
  };
}
