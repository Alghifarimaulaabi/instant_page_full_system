"use client";

import React, { useState } from "react";
import {
  Settings,
  Lock,
  Bell,
  BellOff,
  Loader2,
  User,
  Trash2,
  AlertTriangle,
  Shield,
  Download,
  KeyRound,
  Smartphone,
  Monitor,
} from "lucide-react";
import PasswordInput from "@/components/ui/PasswordInput";

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition text-xs placeholder:text-[var(--muted)] hover:border-[var(--ink)]/30 disabled:opacity-60 disabled:cursor-not-allowed";

const SETTINGS_PASSWORD_CLASS =
  "w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition text-xs placeholder:text-[var(--muted)] hover:border-[var(--ink)]/30";

const BTN_PRIMARY =
  "px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white font-bold text-xs rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer shadow-xs";

const BTN_DANGER =
  "px-4 py-2.5 bg-rose-700 hover:bg-rose-800 active:scale-[0.98] text-white font-bold text-xs rounded-xl transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-xs";

const CARD_CLASS =
  "border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md hover:border-emerald-500/20";

const CARD_HEADER_CLASS =
  "flex items-center gap-3.5 px-6 py-4 border-b border-[var(--line)] bg-[var(--surface-soft)]/70";

const LABEL_CLASS = "block text-[11px] font-bold text-[var(--ink)] tracking-wide";

type TabId = "profile" | "security" | "notifications" | "privacy";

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
  const [activeTab, setActiveTab] = useState<TabId>("profile");

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: "profile", label: "Informasi Profil", icon: User },
    { id: "security", label: "Keamanan", icon: Lock },
    { id: "notifications", label: "Notifikasi", icon: Bell },
    { id: "privacy", label: "Privasi", icon: Shield },
  ];

  return (
    <section className="space-y-7 max-w-5xl animate-in fade-in duration-200">
      {/* ── Page Header ── */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-emerald-500/5 p-6 shadow-sm">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/8 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-xl" />
        <div className="relative flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 shrink-0 shadow-sm">
            <Settings className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">
                Pengaturan Akun
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-300">
                <Settings className="w-3 h-3" />
                Kelola
              </span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed max-w-2xl">
              Atur informasi profil, keamanan, notifikasi, dan privasi data akun Anda.
            </p>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-[var(--line)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-3 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-emerald-600 rounded-full" />
              )}
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Tab Content ── */}
      <div className="animate-in fade-in duration-150">
        {/* Informasi Profil */}
        {activeTab === "profile" && (
          <div className={CARD_CLASS}>
            <div className={CARD_HEADER_CLASS}>
              <div className="relative p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                <User className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-600 text-white text-[8px] font-black">1</span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)] leading-tight">
                  Informasi Profil
                </h3>
                <p className="text-[10px] text-[var(--muted)] mt-0.5">
                  Nama yang tampil pada akun dan halaman Anda
                </p>
              </div>
            </div>
            <div className="p-6">
              <form onSubmit={onUpdateName} className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Nama Lengkap</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => onProfileNameChange(e.target.value)}
                    required
                    placeholder="Masukkan nama lengkap Anda"
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="space-y-2">
                  <label className={LABEL_CLASS}>Alamat Email</label>
                  <input
                    type="email"
                    value={profileEmail}
                    disabled
                    className={`${INPUT_CLASS} bg-[var(--surface-soft)] text-[var(--muted)] cursor-not-allowed`}
                  />
                  {authProviders.includes("google") && (
                    <p className="text-[10px] text-[var(--muted)] flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                      Akun terhubung dengan Google
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    disabled={nameLoading || !profileName.trim()}
                    className={BTN_PRIMARY}
                  >
                    {nameLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <User className="w-3.5 h-3.5" />
                    )}
                    <span>Simpan Nama</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Keamanan */}
        {activeTab === "security" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Ubah Kata Sandi */}
            <div className={CARD_CLASS}>
              <div className={CARD_HEADER_CLASS}>
                <div className="relative p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 shrink-0">
                  <Lock className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-amber-600 text-white text-[8px] font-black">2</span>
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)] leading-tight">
                    Ubah Kata Sandi
                  </h3>
                  <p className="text-[10px] text-[var(--muted)] mt-0.5">
                    Perbarui kata sandi akun Anda secara berkala
                  </p>
                </div>
              </div>
              <div className="p-6">
                <form onSubmit={onUpdatePassword} className="space-y-5">
                  {authProviders.includes("google") ? (
                    <>
                      <div className="flex items-center gap-2.5">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--line)] to-transparent"></div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted)]">Kata Sandi Login Email</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--line)] to-transparent"></div>
                      </div>
                      <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/15 text-[11px] text-[var(--muted)] leading-relaxed">
                        {hasPassword
                          ? "Login utama Anda melalui Google. Kata sandi di bawah hanya untuk login alternatif dengan email — masukkan kata sandi lama jika ingin menggantinya."
                          : "Login utama Anda melalui Google. Anda belum memiliki kata sandi email — atur kata sandi baru jika ingin bisa login tanpa Google."}
                      </div>
                      {hasPassword ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                          <div className="space-y-2">
                            <label className="block font-bold text-[var(--ink)]">Kata Sandi Lama</label>
                            <PasswordInput
                              value={currentPassword}
                              onChange={(e) => onCurrentPasswordChange(e.target.value)}
                              required
                              placeholder="Kata sandi email saat ini"
                              className={SETTINGS_PASSWORD_CLASS}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="block font-bold text-[var(--ink)]">Kata Sandi Baru</label>
                            <PasswordInput
                              value={newPassword}
                              onChange={(e) => onNewPasswordChange(e.target.value)}
                              required
                              minLength={8}
                              placeholder="Minimal 8 karakter"
                              className={SETTINGS_PASSWORD_CLASS}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="text-xs max-w-md space-y-2">
                          <label className="block font-bold text-[var(--ink)]">Kata Sandi Baru</label>
                          <PasswordInput
                            value={newPassword}
                            onChange={(e) => onNewPasswordChange(e.target.value)}
                            required
                            minLength={8}
                            placeholder="Minimal 8 karakter"
                            className={SETTINGS_PASSWORD_CLASS}
                          />
                          <p className="text-[10px] text-[var(--muted)]">
                            Tidak perlu kata sandi lama — akun Google belum memiliki kata sandi email.
                          </p>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2.5">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--line)] to-transparent"></div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted)]">Ubah Kata Sandi</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--line)] to-transparent"></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                        <div className="space-y-2">
                          <label className="block font-bold text-[var(--ink)]">Kata Sandi Lama</label>
                          <PasswordInput
                            value={currentPassword}
                            onChange={(e) => onCurrentPasswordChange(e.target.value)}
                            required
                            placeholder="Masukkan kata sandi saat ini"
                            className={SETTINGS_PASSWORD_CLASS}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block font-bold text-[var(--ink)]">Kata Sandi Baru</label>
                          <PasswordInput
                            value={newPassword}
                            onChange={(e) => onNewPasswordChange(e.target.value)}
                            required
                            minLength={8}
                            placeholder="Minimal 8 karakter"
                            className={SETTINGS_PASSWORD_CLASS}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {settingsStatus && (
                    <div
                      className={`flex items-center gap-2 text-xs font-semibold px-3.5 py-2.5 rounded-xl border ${
                        settingsError
                          ? "text-rose-700 dark:text-rose-400 bg-rose-500/5 border-rose-500/20"
                          : "text-emerald-700 dark:text-emerald-400 bg-emerald-500/5 border-emerald-500/20"
                      }`}
                    >
                      {settingsStatus}
                    </div>
                  )}

                  <div className="pt-1">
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
                        <KeyRound className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {authProviders.includes("google")
                          ? hasPassword
                            ? "Perbarui Kata Sandi Email"
                            : "Atur Kata Sandi Email"
                          : "Perbarui Kata Sandi"}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Ringkasan Keamanan */}
            <div className={CARD_CLASS}>
              <div className={CARD_HEADER_CLASS}>
                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 shrink-0">
                  <Shield className="w-4 h-4 text-indigo-700 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)] leading-tight">
                    Ringkasan Keamanan
                  </h3>
                  <p className="text-[10px] text-[var(--muted)] mt-0.5">
                    Status keamanan akun Anda
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10">
                      <Smartphone className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">Login Google</p>
                      <p className="text-[10px] text-[var(--muted)]">
                        {authProviders.includes("google") ? "Terhubung" : "Tidak terhubung"}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                    authProviders.includes("google")
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20"
                      : "bg-[var(--surface)] text-[var(--muted)] border-[var(--line)]"
                  }`}>
                    {authProviders.includes("google") ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10">
                      <Lock className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">Kata Sandi</p>
                      <p className="text-[10px] text-[var(--muted)]">
                        {hasPassword ? "Sudah diatur" : "Belum diatur"}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                    hasPassword
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20"
                  }`}>
                    {hasPassword ? "Aman" : "Perlu diatur"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-sky-500/10">
                      <Monitor className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">Sesi Aktif</p>
                      <p className="text-[10px] text-[var(--muted)]">
                        Login dari perangkat ini
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    Aman
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notifikasi */}
        {activeTab === "notifications" && (
          <div className={CARD_CLASS}>
            <div className={CARD_HEADER_CLASS}>
              <div className="relative p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 shrink-0">
                <Bell className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-sky-600 text-white text-[8px] font-black">3</span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)] leading-tight">Notifikasi</h3>
                <p className="text-[10px] text-[var(--muted)] mt-0.5">
                  Atur preferensi pemberitahuan via email
                </p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-[var(--ink)]">Notifikasi Email Prospek</h4>
                    {leadNotifEnabled && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Aktif
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                    Terima pemberitahuan langsung saat ada prospek mengisi formulir.
                  </p>
                </div>
                <button
                  onClick={onToggleNotif}
                  disabled={notifToggleLoading}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer self-start sm:self-auto shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${
                    leadNotifEnabled
                      ? "bg-emerald-800 text-white border border-emerald-800 shadow-sm hover:bg-emerald-900"
                      : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)] hover:border-emerald-500/30"
                  }`}
                >
                  {notifToggleLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : leadNotifEnabled ? (
                    <Bell className="w-3.5 h-3.5" />
                  ) : (
                    <BellOff className="w-3.5 h-3.5" />
                  )}
                  <span>{leadNotifEnabled ? "Aktif" : "Nonaktif"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Privasi */}
        {activeTab === "privacy" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Ekspor Data */}
            <div className={CARD_CLASS}>
              <div className={CARD_HEADER_CLASS}>
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                  <Download className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)] leading-tight">
                    Ekspor Data
                  </h3>
                  <p className="text-[10px] text-[var(--muted)] mt-0.5">
                    Unduh data pribadi dan prospek
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)]/80 space-y-3 hover:border-emerald-500/25 transition-colors">
                  <div>
                    <h5 className="text-[11px] font-bold text-[var(--ink)]">
                      Ekspor Data Pribadi (JSON)
                    </h5>
                    <p className="text-[10px] text-[var(--muted)] mt-1 leading-relaxed">
                      Unduh seluruh data profil, situs, media, prospek, dan invoice Anda dalam file JSON.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onExportJSON}
                    className="w-full px-3 py-2 bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white font-bold text-[10px] rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-3 h-3" />
                    Ekspor JSON
                  </button>
                </div>
                <div className="p-4 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)]/80 space-y-3 hover:border-emerald-500/25 transition-colors">
                  <div>
                    <h5 className="text-[11px] font-bold text-[var(--ink)]">
                      Ekspor Seluruh Prospek (CSV)
                    </h5>
                    <p className="text-[10px] text-[var(--muted)] mt-1 leading-relaxed">
                      Ekspor semua data leads/prospek dari semua landing page yang Anda miliki langsung ke format CSV.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onExportCSV}
                    className="w-full px-3 py-2 bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white font-bold text-[10px] rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-3 h-3" />
                    Ekspor CSV Prospek
                  </button>
                </div>
              </div>
            </div>

            {/* Zona Berbahaya */}
            <div className="relative p-5 border-2 border-rose-500/30 rounded-xl bg-gradient-to-br from-rose-500/[0.03] to-transparent space-y-4">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500/50 to-transparent rounded-t-xl"></div>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 shrink-0">
                  <Trash2 className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-rose-700 dark:text-rose-400">
                    Zona Berbahaya — Penghapusan Akun
                  </h5>
                  <p className="text-[10px] text-rose-600/70 dark:text-rose-400/70 mt-0.5">
                    Tindakan ini tidak dapat dibatalkan
                  </p>
                </div>
              </div>

              {deletionRequestedAt ? (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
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
                  <div className="text-[10px] text-[var(--muted)] space-y-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg p-4">
                    <p className="font-bold text-[var(--ink)] text-[11px]">Cara mengajukan penghapusan akun:</p>
                    <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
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
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md">
                    {hasPassword && (
                      <div className="flex-1 min-w-0">
                        <PasswordInput
                          value={deletePassword}
                          onChange={(e) => setDeletePassword(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              if (deletePassword) onDeleteAccount(deletePassword);
                            }
                          }}
                          placeholder="Konfirmasi kata sandi Anda"
                          className="px-3 py-2 text-[11px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-lg outline-hidden focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 w-full"
                        />
                      </div>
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
                      className={BTN_DANGER}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Ajukan Penghapusan Akun
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
