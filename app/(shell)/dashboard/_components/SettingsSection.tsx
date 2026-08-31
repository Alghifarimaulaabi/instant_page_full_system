"use client";

import React, { useState } from "react";
import {
  Settings,
  Lock,
  Bell,
  Loader2,
  User,
  Trash2,
  AlertTriangle,
  Mail,
  ShieldCheck,
  Download,
  FileSpreadsheet,
  FileJson,
  KeyRound,
  CheckCircle2,
  Shield,
  Camera,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/ui/PasswordInput";
import Modal from "@/components/ui/Modal";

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
  deletionRequestedAt?: string | null;
  onProfileNameChange: (val: string) => void;
  onNewPasswordChange: (val: string) => void;
  onCurrentPasswordChange: (val: string) => void;
  onUpdateName: (e: React.FormEvent) => void;
  onUpdatePassword: (e: React.FormEvent) => void;
  onToggleNotif: () => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
  onDeleteAccount: (password: string) => Promise<boolean>;
  showToast?: (msg: string) => void;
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
  showToast,
}: SettingsSectionProps) {
  const t = useTranslations("Dashboard.settings");
  const [activeTab, setActiveTab] = useState<"profile_security" | "notifications" | "privacy">("profile_security");

  // Local state for UI
  const [confirmPassword, setConfirmPassword] = useState("");
  const [productUpdateNotif, setProductUpdateNotif] = useState(true);
  const [newsletterNotif, setNewsletterNotif] = useState(true);

  // Delete modal state
  const [deletePassword, setDeletePassword] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const initials = profileName
    ? profileName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "DA";

  const handleOpenDeleteModal = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (hasPassword && !deletePassword.trim()) {
      alert("Silakan masukkan kata sandi Anda terlebih dahulu.");
      return;
    }
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    setDeleteLoading(true);
    try {
      const success = await onDeleteAccount(deletePassword);
      if (!success) {
        setDeleteLoading(false);
      }
    } catch {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6 animate-in fade-in duration-200 pb-16 text-[var(--ink)]">
      {/* ── 1. HEADER BANNER (FULL WIDTH) ── */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--line)] p-6 rounded-3xl shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-500/20 shadow-xs">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">
              {t("title")}
            </h1>
            <p className="text-xs text-[var(--muted)] mt-0.5 font-medium">
              Kelola informasi profil, keamanan kata sandi, dan preferensi akun Anda dalam satu tempat.
            </p>
          </div>
        </div>

        {/* User Identity Pill Badge */}
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] self-stretch md:self-auto shrink-0 justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-black text-xs flex items-center justify-center shadow-xs">
              {initials}
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--ink)] truncate max-w-[160px]">
                {profileName || "Pengguna"}
              </div>
              <div className="text-[10px] text-[var(--muted)] truncate max-w-[160px] font-medium">
                {profileEmail}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Aktif
          </span>
        </div>
      </div>

      {/* ── 2. TOP NAVIGATION TABS (3 MAIN UNIFIED TABS) ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
        {/* Tab 1: Informasi Profil & Keamanan */}
        <button
          type="button"
          onClick={() => setActiveTab("profile_security")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex items-center gap-3.5 ${
            activeTab === "profile_security"
              ? "bg-[var(--surface)] border-emerald-600 shadow-sm border-t-4 border-t-emerald-600"
              : "bg-[var(--surface)] border-[var(--line)] hover:border-emerald-500/40 opacity-80 hover:opacity-100"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0 font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-[var(--ink)]">Informasi Profil &amp; Keamanan</div>
            <div className="text-[10px] text-[var(--muted)] font-medium">Data diri, email, dan kata sandi</div>
          </div>
        </button>

        {/* Tab 2: Preferensi Notifikasi */}
        <button
          type="button"
          onClick={() => setActiveTab("notifications")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex items-center gap-3.5 ${
            activeTab === "notifications"
              ? "bg-[var(--surface)] border-emerald-600 shadow-sm border-t-4 border-t-emerald-600"
              : "bg-[var(--surface)] border-[var(--line)] hover:border-emerald-500/40 opacity-80 hover:opacity-100"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0 font-bold">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-[var(--ink)]">Preferensi Notifikasi</div>
            <div className="text-[10px] text-[var(--muted)] font-medium">Pengaturan notifikasi email &amp; leads</div>
          </div>
        </button>

        {/* Tab 3: Privasi & Ekspor Data */}
        <button
          type="button"
          onClick={() => setActiveTab("privacy")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex items-center gap-3.5 ${
            activeTab === "privacy"
              ? "bg-[var(--surface)] border-emerald-600 shadow-sm border-t-4 border-t-emerald-600"
              : "bg-[var(--surface)] border-[var(--line)] hover:border-emerald-500/40 opacity-80 hover:opacity-100"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0 font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-[var(--ink)]">Privasi &amp; Ekspor Data (UU PDP)</div>
            <div className="text-[10px] text-[var(--muted)] font-medium">Portabilitas data &amp; zona bahaya</div>
          </div>
        </button>
      </div>

      {/* ── 3. TAB CONTENT 1: INFORMASI PROFIL & KEAMANAN (MERGED FULL-WIDTH GRID) ── */}
      {activeTab === "profile_security" && (
        <div className="w-full space-y-6">
          {/* ROW 1: DATA DIRI (7 COLS) & FOTO PROFIL (5 COLS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
            {/* Box A: Data Diri & Identitas */}
            <div className="lg:col-span-7 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs space-y-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4 border-b border-[var(--line)] pb-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[var(--ink)]">Informasi Profil</h3>
                    <p className="text-[11px] text-[var(--muted)] font-medium">Perbarui nama lengkap dan alamat email Anda.</p>
                  </div>
                </div>

                <form onSubmit={onUpdateName} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => onProfileNameChange(e.target.value)}
                        required
                        placeholder="Nama Anda"
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Alamat Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={profileEmail}
                        disabled
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] rounded-xl font-medium cursor-not-allowed"
                      />
                    </div>
                    {authProviders.includes("google") && (
                      <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Terhubung dengan Google OAuth
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={nameLoading || !profileName.trim()}
                      className="px-6 py-2.5 bg-[#1E9E6A] hover:bg-[#178458] active:scale-95 text-white font-bold text-xs rounded-xl transition-all shadow-sm disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                    >
                      {nameLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                      <span>Simpan Perubahan</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Box B: Foto Profil */}
            <div className="lg:col-span-5 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs flex flex-col justify-between items-center text-center">
              <div className="w-full flex items-center gap-3 border-b border-[var(--line)] pb-4 text-left">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)]">Foto Profil</h3>
                  <p className="text-[11px] text-[var(--muted)] font-medium">Gambar avatar profil Anda.</p>
                </div>
              </div>

              <div className="py-6 flex flex-col items-center justify-center">
                <div className="relative mb-3">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-black text-2xl flex items-center justify-center border-4 border-emerald-500/30 shadow-md">
                    {initials}
                  </div>
                  <div className="absolute bottom-0 right-0 bg-emerald-600 text-white rounded-full p-1.5 border-2 border-[var(--surface)] shadow-xs">
                    <Camera className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="text-xs font-bold text-[var(--ink)]">{profileName || "User Avatar"}</div>
                <div className="text-[10px] text-[var(--muted)] font-medium mt-0.5">JPG, PNG maks. 2MB</div>
              </div>

              <button
                type="button"
                onClick={() => showToast ? showToast("Fitur unggah foto profil akan tersedia di pembaruan berikutnya.") : undefined}
                className="w-full py-2.5 px-4 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--surface)] font-bold text-xs rounded-xl transition cursor-pointer shadow-xs"
              >
                Ubah Foto Profil
              </button>
            </div>
          </div>

          {/* ROW 2: KATASANDI (7 COLS) & RINGKASAN KEAMANAN (5 COLS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
            {/* Box C: Ubah Kata Sandi */}
            <div className="lg:col-span-7 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[var(--ink)]">Keamanan &amp; Ubah Kata Sandi</h3>
                    <p className="text-[11px] text-[var(--muted)] font-medium">
                      Pastikan kata sandi Anda kuat dan tidak mudah ditebak.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900 dark:text-emerald-300 text-xs font-bold">
                  <span className="tracking-widest">****</span>
                  <Lock className="w-3.5 h-3.5" />
                </div>
              </div>

              <form onSubmit={onUpdatePassword} className="space-y-4">
                {authProviders.includes("google") && !hasPassword ? (
                  <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 text-xs leading-relaxed font-medium">
                    ℹ️ Anda login via Google. Atur kata sandi baru jika ingin bisa login dengan email &amp; password manual.
                  </div>
                ) : null}

                {/* Kata Sandi Lama */}
                {hasPassword && (
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Kata Sandi Lama
                    </label>
                    <PasswordInput
                      value={currentPassword}
                      onChange={(e) => onCurrentPasswordChange(e.target.value)}
                      required
                      placeholder="Masukkan kata sandi lama"
                      className="w-full px-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-medium transition-all"
                    />
                  </div>
                )}

                {/* Kata Sandi Baru & Konfirmasi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Kata Sandi Baru
                    </label>
                    <PasswordInput
                      value={newPassword}
                      onChange={(e) => onNewPasswordChange(e.target.value)}
                      required
                      minLength={8}
                      placeholder="Minimal 8 karakter"
                      className="w-full px-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-medium transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Konfirmasi Kata Sandi Baru
                    </label>
                    <PasswordInput
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi kata sandi baru"
                      className="w-full px-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-medium transition-all"
                    />
                  </div>
                </div>

                {settingsStatus && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                      settingsError
                        ? "bg-rose-500/10 text-rose-600 border border-rose-500/20"
                        : "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20"
                    }`}
                  >
                    {settingsError ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    <span>{settingsStatus}</span>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={
                      settingsLoading ||
                      !newPassword ||
                      (hasPassword && !currentPassword)
                    }
                    className="px-6 py-2.5 bg-[#1E9E6A] hover:bg-[#178458] active:scale-95 text-white font-bold text-xs rounded-xl transition-all shadow-sm disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                  >
                    {settingsLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Lock className="w-3.5 h-3.5" />}
                    <span>Perbarui Kata Sandi</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Box D: Ringkasan Keamanan */}
            <div className="lg:col-span-5 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs space-y-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4 mb-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[var(--ink)]">Ringkasan Keamanan</h3>
                    <p className="text-[11px] text-[var(--muted)] font-medium">Status proteksi akun Anda.</p>
                  </div>
                </div>

                <div className="p-4 border border-[var(--line)] rounded-2xl bg-[var(--surface-soft)] space-y-3.5 text-xs font-medium">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--muted)]">Status Kata Sandi</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-extrabold text-[11px] flex items-center gap-1 border border-emerald-500/20">
                      Kuat <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                    <span className="text-[var(--muted)]">Verifikasi Email</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-extrabold text-[11px] flex items-center gap-1 border border-emerald-500/20">
                      Terverifikasi <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                    <span className="text-[var(--muted)]">Sesi Login</span>
                    <span className="text-[var(--ink)] font-bold">Aktif saat ini</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                    <span className="text-[var(--muted)]">Status Keamanan</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      Aman &amp; Terlindungi <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-[11px] text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-2 mt-2">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Kredensial akun Anda dilindungi enkripsi standar industri.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. TAB CONTENT 2: PREFERENSI NOTIFIKASI (FULL WIDTH GRID) ── */}
      {activeTab === "notifications" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
          {/* Main Notifikasi Box (7 Cols) */}
          <div className="lg:col-span-7 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs space-y-5">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)]">Preferensi Notifikasi</h3>
                <p className="text-[11px] text-[var(--muted)] font-medium">Pilih jenis notifikasi yang ingin Anda terima di email.</p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs">
              {/* Switch 1: Lead Email Notification */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)]">
                <div>
                  <div className="font-bold text-[var(--ink)]">Notifikasi Email Prospek</div>
                  <div className="text-[10px] text-[var(--muted)] font-medium mt-0.5">Terima pemberitahuan langsung saat ada leads baru masuk dari landing page Anda</div>
                </div>
                <button
                  type="button"
                  onClick={onToggleNotif}
                  disabled={notifToggleLoading}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                    leadNotifEnabled ? "bg-[#1E9E6A]" : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform absolute top-1 left-1 ${
                      leadNotifEnabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Switch 2: Update Produk */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)]">
                <div>
                  <div className="font-bold text-[var(--ink)]">Update Produk &amp; Fitur Baru</div>
                  <div className="text-[10px] text-[var(--muted)] font-medium mt-0.5">Dapatkan info pembaruan editor, template baru, dan optimasi sistem</div>
                </div>
                <button
                  type="button"
                  onClick={() => setProductUpdateNotif(!productUpdateNotif)}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                    productUpdateNotif ? "bg-[#1E9E6A]" : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform absolute top-1 left-1 ${
                      productUpdateNotif ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Switch 3: Newsletter & Tips */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)]">
                <div>
                  <div className="font-bold text-[var(--ink)]">Newsletter &amp; Tips Konversi</div>
                  <div className="text-[10px] text-[var(--muted)] font-medium mt-0.5">Tips copywriting, panduan iklan, dan inspirasi desain landing page</div>
                </div>
                <button
                  type="button"
                  onClick={() => setNewsletterNotif(!newsletterNotif)}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                    newsletterNotif ? "bg-[#1E9E6A]" : "bg-gray-300 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform absolute top-1 left-1 ${
                      newsletterNotif ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Info Side Box (5 Cols) */}
          <div className="lg:col-span-5 p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4 mb-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)]">Pemberitahuan Real-time</h3>
                  <p className="text-[11px] text-[var(--muted)] font-medium">Bantu Anda merespons calon pelanggan lebih cepat.</p>
                </div>
              </div>

              <div className="space-y-3 text-xs font-medium text-[var(--muted)] leading-relaxed">
                <p>
                  Notifikasi email dikirimkan secara otomatis setiap kali ada pengunjung mengisi formulir prospek pada situs landing page Anda.
                </p>
                <p>
                  Anda juga dapat memantau seluruh riwayat prospek secara langsung pada tab <strong className="text-[var(--ink)]">Leads &amp; WA</strong> di menu dashboard utama.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Pengiriman email notifikasi aktif 24/7.</span>
            </div>
          </div>
        </div>
      )}

      {/* ── 5. TAB CONTENT 3: PRIVASI & PORTABILITAS DATA (UU PDP & ZONA BAHAYA) ── */}
      {activeTab === "privacy" && (
        <div className="w-full space-y-6">
          <div className="p-6 bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)]">
                  Privasi &amp; Portabilitas Data (Sesuai Regulasi UU PDP)
                </h3>
                <p className="text-[11px] text-[var(--muted)] font-medium">
                  Hak portabilitas data Anda — unduh salinan data profil dan prospek kapan saja secara independen.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface-soft)] space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center">
                    <FileJson className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-[var(--ink)]">{t("exportJsonTitle")}</h4>
                  <p className="text-[11px] text-[var(--muted)] font-medium leading-relaxed">
                    Unduh salinan arsip data akun, situs, media, dan riwayat tagihan Anda (JSON format).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExportJSON}
                  className="w-full py-2.5 px-4 bg-[#1E9E6A] hover:bg-[#178458] text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t("exportJson")}</span>
                </button>
              </div>

              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface-soft)] space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-900 dark:text-emerald-300 flex items-center justify-center">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-[var(--ink)]">{t("exportCsvTitle")}</h4>
                  <p className="text-[11px] text-[var(--muted)] font-medium leading-relaxed">
                    Ekspor seluruh daftar kontak prospek / leads dari semua halaman landing page Anda ke CSV.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExportCSV}
                  className="w-full py-2.5 px-4 bg-[#1E9E6A] hover:bg-[#178458] text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t("exportCsv")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Account Deletion Danger Box */}
          <div className="p-6 bg-rose-500/5 border border-rose-500/20 rounded-3xl shadow-xs space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-rose-600 dark:text-rose-400">
                  Zona Bahaya — Penghapusan Akun Permanen
                </h3>
                <p className="text-[11px] text-[var(--muted)] font-medium">
                  Tindakan ini akan menghapus akun dan seluruh data terkait selamanya.
                </p>
              </div>
            </div>

            <form onSubmit={handleOpenDeleteModal} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md">
              {hasPassword && (
                <div className="flex-1 min-w-0">
                  <PasswordInput
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    placeholder="Masukkan kata sandi Anda"
                    className="w-full px-3.5 py-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-rose-500 font-medium"
                  />
                </div>
              )}
              <button
                type="submit"
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t("deleteBtn")}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── 6. MODAL KONFIRMASI PENGHAPUSAN AKUN ── */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => !deleteLoading && setShowDeleteModal(false)}
        maxWidth="md"
        title={
          <span className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-black text-base">
            <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0" />
            {t("deleteConfirmTitle")}
          </span>
        }
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <button
              type="button"
              disabled={deleteLoading}
              onClick={() => setShowDeleteModal(false)}
              className="px-4 py-2 border border-slate-300 dark:border-[var(--line)] bg-slate-100 hover:bg-slate-200 dark:bg-[var(--surface)] dark:hover:bg-[var(--surface-soft)] text-slate-800 dark:text-[var(--ink)] text-xs font-bold rounded-xl transition-all cursor-pointer disabled:opacity-50"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              disabled={deleteLoading}
              onClick={handleConfirmDelete}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md disabled:opacity-50"
            >
              {deleteLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{t("deleteLoading")}</span>
                </>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t("deleteConfirmBtn")}</span>
                </>
              )}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-slate-800 dark:text-rose-100 text-xs leading-relaxed space-y-2.5 shadow-xs">
            <p className="font-black text-sm text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" /> PERINGATAN PERMANEN
            </p>
            <p className="font-semibold text-slate-900 dark:text-rose-100">
              Apakah Anda yakin ingin menghapus akun Anda? Seluruh data yang terkait akan langsung dihapus selamanya:
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-1 font-semibold text-slate-800 dark:text-rose-200">
              <li>Semua Landing Page &amp; domain yang Anda buat</li>
              <li>Seluruh daftar kontak prospek / formulir leads</li>
              <li>File media, gambar, dan aset yang telah diunggah</li>
              <li>Langganan, riwayat tagihan, dan sesi akun Anda</li>
            </ul>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            {hasPassword
              ? "Setelah Anda mengonfirmasi, akun akan langsung dihapus dan Anda akan dialihkan ke halaman login."
              : "Akun login Google Anda akan diputus dan seluruh data dihapus secara permanen."}
          </p>
        </div>
      </Modal>
    </div>
  );
}
