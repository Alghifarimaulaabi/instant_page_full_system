"use client";

import React, { useState, useEffect } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/ui/PasswordInput";

type RecoveryStep = 1 | 2 | 3 | "done";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const t = useTranslations("Auth");
  const { data: session, status } = useSession();

  const [step, setStep] = useState<RecoveryStep>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [devResetPath, setDevResetPath] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      router.replace("/dashboard");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <>
        <span className="eyebrow">{t("forgot.eyebrow")}</span>
        <h1>{t("forgot.title")}</h1>
        <p className="flow-subtitle">{t("checkingSession")}</p>
      </>
    );
  }

  if (status === "authenticated" && session?.user) {
    return (
      <>
        <span className="eyebrow">{t("forgot.eyebrow")}</span>
        <h1>{t("alreadyLoggedIn")}</h1>
        <p className="flow-subtitle">{t("redirectingSession")}</p>
        <div className="mt-6">
          <NextLink href="/dashboard" className="btn btn-primary auth-submit text-center">
            {t("goToDashboard")}
          </NextLink>
        </div>
      </>
    );
  }

  const requestResetCode = async (targetEmail: string) => {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: targetEmail }),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      const retryAfter = Number(data.error?.details?.retryAfterSeconds);
      if (res.status === 429 && Number.isFinite(retryAfter) && retryAfter > 0) {
        setResendCooldown(Math.ceil(retryAfter));
      }
      throw new Error(data.error?.message || t("forgot.errRequestFailed"));
    }

    setResendCooldown(60);

    if (data.data?.deliveryMode === "dev" && data.data?.devOtp) {
      setDevOtp(data.data.devOtp);
      setDevResetPath(data.data.devResetPath || null);
    } else {
      setDevOtp(null);
      setDevResetPath(null);
    }

    return data.data?.message as string | undefined;
  };

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError(t("errors.emailRequired"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t("errors.invalidEmail"));
      return;
    }

    setLoading(true);
    setError(null);
    setInfoMessage(null);

    try {
      const msg = await requestResetCode(trimmedEmail);
      setEmail(trimmedEmail);
      setOtp("");
      setInfoMessage(msg || null);
      setStep(2);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : t("forgot.errConnection"));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || resending || resendCooldown > 0) return;

    setResending(true);
    setError(null);
    try {
      const msg = await requestResetCode(trimmedEmail);
      setInfoMessage(msg || null);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : t("forgot.errConnection"));
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOtp = otp.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (cleanOtp.length !== 6) {
      setError(t("forgot.errInvalidOtp"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, otp: cleanOtp }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error?.message || t("forgot.errInvalidOtp"));
        return;
      }

      setOtp(cleanOtp);
      setStep(3);
    } catch (err) {
      console.error(err);
      setError(t("forgot.errConnection"));
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    if (!password) {
      setError(t("errors.passwordRequired"));
      return;
    }
    if (password.length < 8) {
      setError(t("errors.passwordMin"));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("forgot.errPasswordMismatch"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, otp: cleanOtp, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error?.message || t("forgot.errRequestFailed"));
        return;
      }

      setStep("done");
    } catch (err) {
      console.error(err);
      setError(t("forgot.errConnection"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">{t("forgot.eyebrow")}</span>
      <h1>
        {step === 2
          ? t("forgot.otpTitle")
          : step === 3
          ? t("forgot.newPasswordTitle")
          : t("forgot.title")}
      </h1>
      <p className="flow-subtitle">
        {step === 2
          ? t("forgot.otpSubtitle", { email })
          : step === 3
          ? t("forgot.newPasswordSubtitle", { email })
          : t("forgot.subtitle")}
      </p>

      <div className="forgot-progress" aria-label="Account recovery steps">
        <span className={step === 1 ? "active" : "complete"}>
          <i>{step === 1 ? "1" : "✓"}</i>
          <b>{t("forgot.step1")}</b>
        </span>
        <span
          className={
            step === 2 ? "active" : step === 3 || step === "done" ? "complete" : ""
          }
        >
          <i>{step === 3 || step === "done" ? "✓" : "2"}</i>
          <b>{t("forgot.step2")}</b>
        </span>
        <span className={step === 3 ? "active" : step === "done" ? "complete" : ""}>
          <i>{step === "done" ? "✓" : "3"}</i>
          <b>{t("forgot.step3")}</b>
        </span>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
            marginBottom: "16px",
            background: "rgba(210,74,67,0.08)",
            border: "1px solid rgba(210,74,67,0.3)",
            color: "#d24a43",
          }}
        >
          {error}
        </div>
      )}

      {step === 1 && (
        <form className="auth-form" onSubmit={handleRequestSubmit} noValidate>
          <label>
            <span>
              {t("forgot.emailLabel")}{" "}
              <span className="text-rose-500" aria-hidden="true">*</span>
            </span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              aria-required="true"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? t("forgot.sending") : t("forgot.sendCode")}
          </button>

          <div className="auth-switch text-center">
            <Link href="/login">{t("forgot.backToLogin")}</Link>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="auth-form" onSubmit={handleVerifyOtp} noValidate>
          {devOtp && (
            <div className="prototype-notice text-center">
              <strong>{t("forgot.devNoticeTitle")}</strong>
              <span>{t("forgot.devNoticeBody")}</span>
              <code>{devOtp}</code>
              {devResetPath && (
                <Link
                  href={devResetPath}
                  className="text-xs font-bold underline mt-1"
                  style={{ color: "var(--accent)" }}
                >
                  {t("forgot.devOrLink")} →
                </Link>
              )}
            </div>
          )}

          {infoMessage && !devOtp && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: 500,
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.28)",
                color: "#169c6a",
              }}
            >
              {infoMessage}
            </div>
          )}

          <label>
            <span>
              {t("forgot.otpLabel")}{" "}
              <span className="text-rose-500" aria-hidden="true">*</span>
            </span>
            <input
              type="text"
              name="otp"
              inputMode="numeric"
              maxLength={6}
              required
              aria-required="true"
              className="otp-input"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder={t("forgot.otpPlaceholder")}
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? t("forgot.verifying") : t("forgot.verifyOtp")}
          </button>

          <div className="flex items-center justify-between text-xs pt-2">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={resending || resendCooldown > 0}
              className="auth-guest !mt-0"
              style={resendCooldown > 0 ? { opacity: 0.6, cursor: "not-allowed" } : undefined}
            >
              {resending
                ? t("forgot.sending")
                : resendCooldown > 0
                  ? `${t("forgot.resendCode")} (${resendCooldown}s)`
                  : t("forgot.resendCode")}
            </button>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep(1);
              }}
              className="auth-guest !mt-0"
            >
              {t("forgot.changeEmail")}
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form className="auth-form" onSubmit={handleResetPassword} noValidate>
          <label>
            <span>
              {t("forgot.newPasswordLabel")}{" "}
              <span className="text-rose-500" aria-hidden="true">*</span>
            </span>
            <PasswordInput
              variant="auth"
              name="password"
              autoComplete="new-password"
              required
              aria-required="true"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          <label>
            <span>
              {t("forgot.confirmPasswordLabel")}{" "}
              <span className="text-rose-500" aria-hidden="true">*</span>
            </span>
            <PasswordInput
              variant="auth"
              name="confirmPassword"
              autoComplete="new-password"
              required
              aria-required="true"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? t("forgot.saving") : t("forgot.savePassword")}
          </button>
        </form>
      )}

      {step === "done" && (
        <div className="space-y-4 text-center mt-2">
          <div
            style={{
              padding: "14px 18px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: 500,
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.3)",
              color: "#10b981",
              textAlign: "left",
              lineHeight: 1.6,
            }}
          >
            {t("forgot.successMessage")}
          </div>
          <div className="pt-2">
            <Link
              href="/login"
              className="btn btn-primary auth-submit inline-block text-center"
            >
              {t("forgot.goToLogin")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
