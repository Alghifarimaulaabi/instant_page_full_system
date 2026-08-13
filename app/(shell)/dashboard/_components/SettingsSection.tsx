"use client";

import React, { useState } from "react";
import { Settings, Lock, Bell, BellOff, Loader2, User, Trash2, AlertTriangle } from "lucide-react";

interface SettingsSectionProps {
  profileName: string;
  profileEmail: string;
  newPassword: string;
  currentPassword: string;
  settingsStatus: string | null;
  settingsError: boolean;
  settingsLoading: boolean;
  nameLoading: boolean;
  leadNotifEnabled: boolean;
  notifToggleLoading: boolean;
  hasPassword: boolean;
  authProviders: string[];
  deletionRequestedAt: string | null;
  onProfileNameChange: (val: string) => void;
  onNewPasswordChange: (val: string) => void;
  onCurrentPasswordChange: (val: string) => void;
  onUpdateName: (e: React.FormEvent) => void;
  onUpdatePassword: (e: React.FormEvent) => void;
  onToggleNotif: () => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
  onDeleteAccount: (password: string) => Promise<boolean>;
}

const BTN_PRIMARY =
  "px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer";

export default function SettingsSection({
  profileName,
  profileEmail,
  newPassword,
  currentPassword,
  settingsStatus,
  settingsError,
  settingsLoading,
  nameLoading,
  leadNotifEnabled,
  notifToggleLoading,
  hasPassword,
  authProviders,
  deletionRequestedAt,
  onProfileNameChange,
  onNewPasswordChange,
  onCurrentPasswordChange,
  onUpdateName,
  onUpdatePassword,
  onToggleNotif,
  onExportJSON,
  onExportCSV,
  onDeleteAccount,
}: SettingsSectionProps) {
  const [deletePassword, setDeletePassword] = useState("");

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
          <Settings className="w-4 h-4 text-emerald-700" /> Informasi Profil
        </h3>

        <form onSubmit={onUpdateName} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Nama Lengkap</label>
            <input
              type="text"
              value={profileName}
              onChange={(e) => onProfileNameChange(e.target.value)}
              required
              placeholder="Masukkan nama lengkap Anda"
              className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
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
            {authProviders.includes("google") && (
              <p className="text-[10px] text-[var(--muted)] mt-1">
                Akun terhubung dengan Google
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={nameLoading || !profileName.trim()} className={BTN_PRIMARY}>
              {nameLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <User className="w-3.5 h-3.5" />
              )}
              <span>Simpan Nama</span>
            </button>
          </div>
        </form>

        {/* Password — tampilan berbeda: akun Google vs daftar manual */}
        <form onSubmit={onUpdatePassword} className="space-y-4 pt-4 border-t border-[var(--line)]">
          {authProviders.includes("google") ? (
            <>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-[var(--ink)]">Kata Sandi Login Email</h4>
                <span className="text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                  Akun Google
                </span>
              </div>
              <p className="text-[11px] text-[var(--muted)] bg-blue-500/5 border border-blue-500/15 rounded-xl p-3">
                {hasPassword
                  ? "Login utama Anda melalui Google. Kata sandi di bawah hanya untuk login alternatif dengan email — masukkan kata sandi lama jika ingin menggantinya."
                  : "Login utama Anda melalui Google. Anda belum memiliki kata sandi email — atur kata sandi baru jika ingin bisa login tanpa Google."}
              </p>

              {hasPassword ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[var(--ink)] mb-1">Kata Sandi Lama</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => onCurrentPasswordChange(e.target.value)}
                      required
                      placeholder="Kata sandi email saat ini"
                      className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[var(--ink)] mb-1">Kata Sandi Baru</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => onNewPasswordChange(e.target.value)}
                      required
                      minLength={8}
                      placeholder="Minimal 8 karakter"
                      className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-xs max-w-md">
                  <label className="block font-bold text-[var(--ink)] mb-1">Kata Sandi Baru</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => onNewPasswordChange(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Minimal 8 karakter"
                    className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
                  />
                  <p className="text-[10px] text-[var(--muted)] mt-1.5">
                    Tidak perlu kata sandi lama — akun Google belum memiliki kata sandi email.
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              <h4 className="text-xs font-bold text-[var(--ink)]">Ubah Kata Sandi</h4>
              <p className="text-[11px] text-[var(--muted)]">
                Masukkan kata sandi lama dan kata sandi baru untuk memperbarui keamanan akun Anda.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[var(--ink)] mb-1">Kata Sandi Lama</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => onCurrentPasswordChange(e.target.value)}
                    required
                    placeholder="Masukkan kata sandi saat ini"
                    className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--ink)] mb-1">Kata Sandi Baru</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => onNewPasswordChange(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Minimal 8 karakter"
                    className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-700"
                  />
                </div>
              </div>
            </>
          )}

          {settingsStatus && (
            <p
              className={`text-xs font-semibold ${
                settingsError
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {settingsStatus}
            </p>
          )}

          <button
            type="submit"
            disabled={
              settingsLoading ||
              !newPassword ||
              ((authProviders.includes("google") ? hasPassword : true) && !currentPassword)
            }
            className={BTN_PRIMARY}
          >
            {settingsLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Lock className="w-3.5 h-3.5" />
            )}
            <span>
              {authProviders.includes("google")
                ? hasPassword
                  ? "Perbarui Kata Sandi Email"
                  : "Atur Kata Sandi Email"
                : "Perbarui Kata Sandi"}
            </span>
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
                ? "bg-emerald-800 text-white border border-emerald-800 shadow-xs"
                : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]"
            }`}
          >
            {leadNotifEnabled ? (
              <Bell className="w-3.5 h-3.5" />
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
              Sesuai dengan regulasi UU PDP, Anda dapat mengekspor atau mengajukan penghapusan data
              akun Anda secara mandiri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-2">
              <h5 className="text-[11px] font-bold text-[var(--ink)]">Ekspor Data Pribadi (JSON)</h5>
              <p className="text-[10px] text-[var(--muted)]">
                Unduh seluruh data profil, situs, media, prospek, dan invoice Anda dalam file JSON.
              </p>
              <button
                type="button"
                onClick={onExportJSON}
                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
              >
                Ekspor JSON
              </button>
            </div>

            <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-2">
              <h5 className="text-[11px] font-bold text-[var(--ink)]">Ekspor Seluruh Prospek (CSV)</h5>
              <p className="text-[10px] text-[var(--muted)]">
                Ekspor semua data leads/prospek dari semua landing page yang Anda miliki langsung ke
                format CSV.
              </p>
              <button
                type="button"
                onClick={onExportCSV}
                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
              >
                Ekspor CSV Prospek
              </button>
            </div>
          </div>

          {/* Account Deletion */}
          <div className="p-4 border border-rose-500/20 rounded-xl bg-rose-500/5 space-y-3">
            <h5 className="text-[11px] font-bold text-rose-600 flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5" />
              Ajukan Penghapusan Akun
            </h5>

            {deletionRequestedAt ? (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong>Permohonan penghapusan sudah diajukan</strong> pada{" "}
                  {new Date(deletionRequestedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                  . Tim kami akan memproses sesuai ketentuan UU PDP.
                </div>
              </div>
            ) : (
              <>
                <div className="text-[10px] text-[var(--muted)] space-y-1.5 bg-[var(--surface)] border border-[var(--line)] rounded-lg p-3">
                  <p className="font-bold text-[var(--ink)]">Cara mengajukan penghapusan akun:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Pastikan Anda sudah mengekspor data penting (JSON/CSV) jika diperlukan.</li>
                    {hasPassword ? (
                      <li>
                        Masukkan <strong>kata sandi akun Anda</strong> di kolom konfirmasi di bawah
                        untuk memverifikasi identitas.
                      </li>
                    ) : (
                      <li>
                        Karena Anda login via Google, <strong>tidak perlu memasukkan kata sandi</strong>.
                        Cukup klik tombol ajukan penghapusan.
                      </li>
                    )}
                    <li>
                      Klik <strong>&quot;Ajukan Penghapusan Akun&quot;</strong> dan konfirmasi
                      dialog peringatan.
                    </li>
                    <li>
                      Akun dan seluruh data (situs, prospek, media) akan dihapus permanen setelah
                      proses verifikasi.
                    </li>
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md">
                  {hasPassword && (
                    <input
                      type="password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (deletePassword) onDeleteAccount(deletePassword);
                        }
                      }}
                      placeholder="Konfirmasi kata sandi Anda"
                      className="px-3 py-1.5 text-[11px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-lg outline-hidden focus:border-rose-500 flex-1"
                    />
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      if (hasPassword && !deletePassword) {
                        alert("Masukkan kata sandi Anda untuk konfirmasi penghapusan akun.");
                        return;
                      }
                      const success = await onDeleteAccount(deletePassword);
                      if (success) setDeletePassword("");
                    }}
                    className="px-4 py-1.5 bg-rose-700 hover:bg-rose-800 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
                  >
                    Ajukan Penghapusan Akun
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
