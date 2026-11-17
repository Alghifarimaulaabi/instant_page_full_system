"use client";

import React from "react";
import { useLocale } from "next-intl";
import { User, Lock, Mail, ArrowRight, Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { PricingPlan, PendingWizardDraft } from "./types";

interface AuthModalProps {
  mode: "REGISTER" | "LOGIN";
  selectedPlan: PricingPlan | null;
  pendingDraft: PendingWizardDraft | null;
  formatPrice: (plan: PricingPlan) => string;
  regName: string;
  setRegName: (val: string) => void;
  regEmail: string;
  setRegEmail: (val: string) => void;
  regPassword: string;
  setRegPassword: (val: string) => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  formLoading: boolean;
  googleAvailable?: boolean;
  googleLoading?: boolean;
  errorMessage: string | null;
  setErrorMessage: (val: string | null) => void;
  loginBlockedSeconds?: number;
  onRegisterSubmit: (e: React.FormEvent) => void;
  onLoginSubmit: (e: React.FormEvent) => void;
  onGoogleSignIn?: () => void;
  onSwitchMode: (mode: "REGISTER" | "LOGIN") => void;
  onClose: () => void;
}

export function AuthModal({
  mode,
  selectedPlan,
  pendingDraft,
  formatPrice,
  regName,
  setRegName,
  regEmail,
  setRegEmail,
  regPassword,
  setRegPassword,
  showPassword,
  setShowPassword,
  formLoading,
  googleAvailable = true,
  googleLoading = false,
  errorMessage,
  setErrorMessage,
  loginBlockedSeconds = 0,
  onRegisterSubmit,
  onLoginSubmit,
  onGoogleSignIn,
  onSwitchMode,
  onClose,
}: AuthModalProps) {
  const locale = useLocale();
  const isEn = locale === "en";
  const isLoginBlocked = mode === "LOGIN" && loginBlockedSeconds > 0;
  const displayError = isLoginBlocked
    ? isEn
      ? `Too many failed login attempts. Your IP address is temporarily blocked for 2 minutes. Please try again in ${loginBlockedSeconds} seconds.`
      : `Terlalu banyak percobaan login gagal. IP Anda diblokir sementara selama 2 menit. Silakan coba lagi dalam ${loginBlockedSeconds} detik.`
    : errorMessage;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      maxWidth="md"
      title={
        mode === "REGISTER" ? (
          <span className="flex items-center gap-2 text-base font-black">
            <User className="w-5 h-5 text-emerald-600" />
            {isEn ? "Create New Account" : "Daftar Akun Baru"}
          </span>
        ) : (
          <span className="flex items-center gap-2 text-base font-black">
            <Lock className="w-5 h-5 text-emerald-600" />
            {isEn ? "Sign In to Your Account" : "Masuk ke Akun Anda"}
          </span>
        )
      }
      description={
        mode === "REGISTER"
          ? isEn
            ? `Complete registration to select the ${selectedPlan?.name || ""} plan.`
            : `Lengkapi pendaftaran untuk memilih paket ${selectedPlan?.name || ""}.`
          : isEn
          ? "Sign in to continue with your subscription payment."
          : "Masuk untuk melanjutkan proses pembayaran paket langganan Anda."
      }
    >
      <div className="space-y-4">
        {/* Selected Plan Summary Banner */}
        {selectedPlan && (
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-emerald-700 dark:text-emerald-300 block">
                {isEn ? "Plan:" : "Paket:"} {selectedPlan.name}
              </span>
              <span className="text-[11px] text-[var(--muted)]">
                {pendingDraft?.title
                  ? `${isEn ? "Template:" : "Template:"} ${pendingDraft.title}`
                  : isEn
                  ? selectedPlan.descriptionEn ?? selectedPlan.description
                  : selectedPlan.description}
              </span>
            </div>
            <span className="font-extrabold text-emerald-700 dark:text-emerald-300 text-sm">
              {formatPrice(selectedPlan)}
            </span>
          </div>
        )}

        {/* Error Alert */}
        {displayError && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{displayError}</span>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={mode === "REGISTER" ? onRegisterSubmit : onLoginSubmit}
          className="space-y-3 pt-1"
        >
          {mode === "REGISTER" && (
            <div className="space-y-1">
              <label className="block text-xs font-bold text-[var(--ink)]">
                {isEn ? "Full Name" : "Nama Lengkap"}{" "}
                <span className="text-rose-500" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  aria-required="true"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder={isEn ? "Your full name" : "Nama lengkap Anda"}
                  className="w-full pl-10 pr-4 py-2.5 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl text-xs font-semibold outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 transition"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-bold text-[var(--ink)]">
              {isEn ? "Email Address" : "Alamat Email"}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl text-xs font-semibold outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 transition"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-[var(--ink)]">
              {isEn ? "Password" : "Kata Sandi"}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={mode === "REGISTER" ? 8 : undefined}
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder={
                  mode === "REGISTER"
                    ? isEn ? "Minimum 8 characters" : "Minimal 8 karakter"
                    : "••••••••"
                }
                className="w-full pl-10 pr-10 py-2.5 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl text-xs font-semibold outline-hidden focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={formLoading || googleLoading || isLoginBlocked}
            className="w-full mt-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isLoginBlocked ? (
              <span>
                {isEn
                  ? `Blocked (${loginBlockedSeconds}s)`
                  : `Diblokir (${loginBlockedSeconds}d)`}
              </span>
            ) : formLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isEn ? "Processing..." : "Memproses Data..."}</span>
              </>
            ) : (
              <>
                <span>
                  {mode === "REGISTER"
                    ? isEn ? "Register & Continue" : "Daftar & Lanjutkan"
                    : isEn ? "Sign In & Continue" : "Masuk & Lanjutkan"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Google Sign-In Divider & Button */}
        {onGoogleSignIn && (
          <>
            <div className="relative flex items-center py-0.5">
              <div className="grow border-t border-[var(--line)]" />
              <span className="shrink mx-3 text-[11px] font-semibold text-[var(--muted)]">
                {isEn ? "or" : "atau"}
              </span>
              <div className="grow border-t border-[var(--line)]" />
            </div>

            {googleAvailable ? (
              <button
                type="button"
                id="modal-auth-google"
                onClick={onGoogleSignIn}
                disabled={googleLoading || formLoading}
                className="w-full py-2.5 px-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs transition flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.6 12.2c0-.6-.1-1.2-.2-1.8H12v3.5h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.2Z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"
                  />
                  <path
                    fill="currentColor"
                    d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1Z"
                  />
                </svg>
                <span>
                  {googleLoading
                    ? isEn
                      ? "Redirecting to Google..."
                      : "Menghubungkan ke Google..."
                    : isEn
                    ? "Continue with Google"
                    : "Lanjutkan dengan Google"}
                </span>
              </button>
            ) : (
              <p className="text-[11px] text-center text-[var(--muted)]">
                {isEn
                  ? "Google sign-in is currently unavailable."
                  : "Login dengan Google belum dikonfigurasi."}
              </p>
            )}
          </>
        )}

        {/* Toggle Switch */}
        <div className="pt-2 text-center text-xs text-[var(--muted)] border-t border-[var(--line)]">
          {mode === "REGISTER" ? (
            <span>
              {isEn ? "Already have an account?" : "Sudah punya akun?"}{" "}
              <button
                type="button"
                onClick={() => {
                  onSwitchMode("LOGIN");
                  setErrorMessage(null);
                }}
                className="font-bold text-emerald-600 hover:underline cursor-pointer"
              >
                {isEn ? "Sign in here" : "Masuk di sini"}
              </button>
            </span>
          ) : (
            <span>
              {isEn ? "Don't have an account?" : "Belum punya akun?"}{" "}
              <button
                type="button"
                onClick={() => {
                  onSwitchMode("REGISTER");
                  setErrorMessage(null);
                }}
                className="font-bold text-emerald-600 hover:underline cursor-pointer"
              >
                {isEn ? "Create a new account" : "Daftar akun baru"}
              </button>
            </span>
          )}
        </div>
      </div>
    </Modal>
  );
}

