"use client";

import React from "react";
import { Settings, Lock, Bell, BellOff, Loader2 } from "lucide-react";

interface SettingsSectionProps {
  profileName: string;
  profileEmail: string;
  newPassword: string;
  currentPassword: string;
  settingsStatus: string | null;
  settingsLoading: boolean;
  leadNotifEnabled: boolean;
  notifToggleLoading: boolean;
  onNewPasswordChange: (val: string) => void;
  onCurrentPasswordChange: (val: string) => void;
  onUpdatePassword: (e: React.FormEvent) => void;
  onToggleNotif: () => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
  onDeleteAccount: (password: string) => Promise<boolean>;
}

export default function SettingsSection({
  profileName,
  profileEmail,
  newPassword,
  currentPassword,
  settingsStatus,
  settingsLoading,
  leadNotifEnabled,
  notifToggleLoading,
  onNewPasswordChange,
  onCurrentPasswordChange,
  onUpdatePassword,
  onToggleNotif,
  onExportJSON,
  onExportCSV,
  onDeleteAccount,
}: SettingsSectionProps) {
  return (
    <section className="space-y-6 max-w-3xl animate-in fade-in duration-200">
      <div className="border-b border-[var(--line)] pb-4">
        <h1 className="text-2xl font-black text-[var(--ink)]">Pengaturan Akun</h1>
        <p className="text-xs text-[var(--muted)] mt-0.5">
          Kelola informasi profil, kata sandi, dan preferensi notifikasi Anda.
        </p>
      </div>

      <div className="p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-6">
        <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2 border-b border-[var(--line)] pb-3">
          <Settings className="w-4 h-4 text-emerald-500" /> Informasi Profil
        </h3>

        {/* Profile Info (Read-only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Nama Lengkap</label>
            <input
              type="text"
              value={profileName}
              disabled
              className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] rounded-xl"
            />
          </div>
          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Alamat Email</label>
            <input
              type="email"
              value={profileEmail}
              disabled
              className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] rounded-xl"
            />
          </div>
        </div>

        {/* Password Update */}
        <form onSubmit={onUpdatePassword} className="space-y-4 pt-4 border-t border-[var(--line)]">
          <h4 className="text-xs font-bold text-[var(--ink)]">Ubah Kata Sandi</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[var(--muted)] mb-1">Kata Sandi Baru</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => onNewPasswordChange(e.target.value)}
                required
                placeholder="Minimal 8 karakter"
                className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          {settingsStatus && (
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {settingsStatus}
            </p>
          )}

          <button
            type="submit"
            disabled={settingsLoading || !newPassword}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
          >
            {settingsLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Lock className="w-3.5 h-3.5" />
            )}
            <span>Perbarui Kata Sandi</span>
          </button>
        </form>

        {/* Notif Toggle */}
        <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-[var(--ink)]">Notifikasi Email Prospek</h4>
            <p className="text-[11px] text-[var(--muted)]">
              Terima pemberitahuan langsung saat ada prospek mengisi formulir.
            </p>
          </div>
          <button
            onClick={onToggleNotif}
            disabled={notifToggleLoading}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              leadNotifEnabled
                ? "bg-emerald-600 text-white border border-emerald-600 shadow-xs"
                : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]"
            }`}
          >
            {leadNotifEnabled ? (
              <Bell className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <BellOff className="w-3.5 h-3.5" />
            )}
            <span>{leadNotifEnabled ? "Aktif" : "Nonaktif"}</span>
          </button>
        </div>

        {/* Kebijakan Data Pribadi (UU PDP) */}
        <div className="pt-6 border-t border-[var(--line)] space-y-4">
          <div>
            <h4 className="text-xs font-bold text-[var(--ink)]">
              Privasi & Keamanan Data (UU PDP)
            </h4>
            <p className="text-[11px] text-[var(--muted)]">
              Sesuai dengan regulasi UU PDP, Anda dapat mengekspor atau mengajukan penghapusan data akun Anda secara mandiri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Export JSON Card */}
            <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-2">
              <h5 className="text-[11px] font-bold text-[var(--ink)]">Ekspor Data Pribadi (JSON)</h5>
              <p className="text-[10px] text-[var(--muted)]">
                Unduh seluruh data profil, situs, media, prospek, dan invoice Anda dalam file JSON.
              </p>
              <button
                type="button"
                onClick={onExportJSON}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
              >
                Ekspor JSON
              </button>
            </div>

            {/* Export CSV Card */}
            <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-2">
              <h5 className="text-[11px] font-bold text-[var(--ink)]">Ekspor Seluruh Prospek (CSV)</h5>
              <p className="text-[10px] text-[var(--muted)]">
                Ekspor semua data leads/prospek dari semua landing page yang Anda miliki langsung ke format CSV.
              </p>
              <button
                type="button"
                onClick={onExportCSV}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
              >
                Ekspor CSV Prospek
              </button>
            </div>
          </div>

          {/* Account Deletion */}
          <div className="p-4 border border-rose-500/20 rounded-xl bg-rose-500/5 space-y-3">
            <h5 className="text-[11px] font-bold text-rose-600">Ajukan Penghapusan Akun</h5>
            <p className="text-[10px] text-[var(--muted)]">
              Tindakan ini akan mengajukan akun dan seluruh data proyek Anda untuk dihapus secara permanen.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md">
              <input
                type="password"
                placeholder="Konfirmasi Kata Sandi Anda"
                id="delete-account-password"
                className="px-3 py-1.5 text-[11px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-lg outline-hidden focus:border-rose-500 flex-1"
              />
              <button
                type="button"
                onClick={async () => {
                  const passwordInput = document.getElementById("delete-account-password") as HTMLInputElement;
                  const password = passwordInput?.value || "";
                  if (!password) {
                    alert("Masukkan kata sandi Anda untuk konfirmasi.");
                    return;
                  }
                  const success = await onDeleteAccount(password);
                  if (success && passwordInput) {
                    passwordInput.value = "";
                  }
                }}
                className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
              >
                Ajukan Penghapusan Akun
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
