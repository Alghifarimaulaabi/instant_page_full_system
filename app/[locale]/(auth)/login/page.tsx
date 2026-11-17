"use client";

import React, { useState, Suspense, useEffect } from "react";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Link } from "@/i18n/routing";
import { signIn, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/ui/PasswordInput";
import { parseLoginRateLimitCode } from "@/lib/auth/login-rate-limit-shared";

function getAuthErrorMessage(
  errorCode: string | null,
  t: (key: string, values?: Record<string, string | number>) => string,
  errorCodeDetail?: string | null
): string | null {
  if (!errorCode) return null;

  if (errorCode === "CredentialsSignin") {
    const rateLimitSeconds = parseLoginRateLimitCode(errorCodeDetail);
    if (rateLimitSeconds !== null) {
      return t("errors.rateLimited", { seconds: rateLimitSeconds });
    }
    if (errorCodeDetail === "no_password") {
      return t("errors.noPassword");
    }
    return t("errors.invalidCredentials");
  }

  if (errorCode === "OAuthAccountNotLinked") {
    return t("errors.accountNotLinked");
  }

  if (errorCode === "Configuration") {
    return t("errors.oauthConfiguration");
  }

  if (errorCode.startsWith("OAuth")) {
    return t("errors.oauthFailed");
  }

  return t("errors.failed");
}

function getSafeCallbackUrl(rawCallback: string | null): string {
  if (!rawCallback) return "/dashboard";
  if (
    rawCallback.startsWith("/") &&
    !rawCallback.startsWith("//") &&
    !/^\/(id|en)?\/?(login|register|forgot-password|reset-password)/.test(rawCallback)
  ) {
    return rawCallback;
  }
  return "/dashboard";
}

function LoginFormContent() {
  const router = useRouter();
  const t = useTranslations("Auth");
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blockedSeconds, setBlockedSeconds] = useState<number>(
    () => parseLoginRateLimitCode(searchParams.get("code")) ?? 0
  );

  const [googleAvailable, setGoogleAvailable] = useState(true);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      router.replace(callbackUrl);
    }
  }, [status, session, callbackUrl, router]);

  useEffect(() => {
    fetch("/api/auth/oauth-status")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setGoogleAvailable(data.data.google);
      })
      .catch(() => setGoogleAvailable(false));
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/login-status", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data?.success && data.data?.blocked && data.data?.retryAfterSeconds > 0) {
          setBlockedSeconds(data.data.retryAfterSeconds);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (blockedSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setBlockedSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [blockedSeconds]);

  const urlErrorCode = searchParams.get("error");
  const urlErrorDetail = searchParams.get("code");
  const urlErrorMessage =
    parseLoginRateLimitCode(urlErrorDetail) !== null && blockedSeconds <= 0
      ? null
      : getAuthErrorMessage(urlErrorCode, t, urlErrorDetail);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (blockedSeconds > 0) {
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError(t("errors.emailRequired"));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t("errors.invalidEmail"));
      return;
    }

    if (!password) {
      setError(t("errors.passwordRequired"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await signIn("credentials", {
        email: trimmedEmail,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!res) {
        setError(t("errors.processLogin"));
        return;
      }

      if (res.error || !res.url) {
        const rateLimitSec = parseLoginRateLimitCode(res.code);
        if (rateLimitSec !== null) {
          setBlockedSeconds(rateLimitSec);
          setError(null);
          return;
        }
        setError(
          getAuthErrorMessage(res.error ?? "CredentialsSignin", t, res.code) ||
            t("errors.invalidCredentials")
        );
        return;
      }

      setBlockedSeconds(0);
      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      console.error(err);
      setError(t("errors.createSession"));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      await signIn("google", { callbackUrl });
    } catch (err) {
      console.error(err);
      setError(t("errors.oauthFailed"));
      setGoogleLoading(false);
    }
  };

  const message = searchParams.get("message");
  const loggedOut = searchParams.get("loggedOut") === "1";
  const blockedMessage =
    blockedSeconds > 0 ? t("errors.rateLimited", { seconds: blockedSeconds }) : null;
  const displayError = blockedMessage || error || urlErrorMessage;

  if (status === "loading") {
    return (
      <>
        <span className="eyebrow">{t("login")}</span>
        <h1>{t("title")}</h1>
        <p className="flow-subtitle">{t("checkingSession")}</p>
      </>
    );
  }

  if (status === "authenticated" && session?.user) {
    return (
      <>
        <span className="eyebrow">{t("login")}</span>
        <h1>{t("alreadyLoggedIn")}</h1>
        <p className="flow-subtitle">
          {t("activeSession")} <strong>{session.user?.email}</strong>. {t("redirectingSession")}
        </p>
        <div className="flex flex-col gap-3 mt-6">
          <NextLink href="/dashboard" className="btn btn-primary auth-submit text-center">
            {t("goToDashboard")}
          </NextLink>
        </div>
      </>
    );
  }

  return (
    <>
      <span className="eyebrow">{t("login")}</span>
      <h1>{t("title")}</h1>
      <p className="flow-subtitle">
        {t("subtitle")}
      </p>

      {loggedOut && (
        <div
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
            marginTop: "16px",
            marginBottom: "4px",
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.3)",
            color: "#10b981",
          }}
        >
          {t("loggedOut")}
        </div>
      )}

      {message && (
        <div
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
            marginTop: "16px",
            marginBottom: "4px",
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.3)",
            color: "#10b981",
          }}
        >
          {message}
        </div>
      )}

      {displayError && (
        <div
          role="alert"
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
            marginTop: "16px",
            marginBottom: "4px",
            background: "rgba(210,74,67,0.08)",
            border: "1px solid rgba(210,74,67,0.3)",
            color: "#d24a43",
          }}
        >
          {displayError}
        </div>
      )}

      <form className="auth-form" id="auth-form" onSubmit={handleSubmit} noValidate>
        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
          />
        </label>
        <label>
          <span>Password</span>
          <PasswordInput
            variant="auth"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>
        <div className="auth-form-link">
          <Link href="/forgot-password">{t("forgotPassword")}</Link>
        </div>
        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={loading || blockedSeconds > 0}
        >
          {blockedSeconds > 0
            ? t("blockedButton", { seconds: blockedSeconds })
            : loading
            ? t("processing")
            : t("login")}
        </button>
      </form>

      <div className="auth-divider">
        <span>{t("or")}</span>
      </div>

      {googleAvailable ? (
        <button
          type="button"
          className="btn btn-secondary auth-google"
          id="auth-google"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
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
          <span>{googleLoading ? t("redirectingGoogle") : t("continueWithGoogle")}</span>
        </button>
      ) : (
        <p className="text-xs text-center" style={{ color: "var(--ip-muted)" }}>
          {t("googleUnavailable")}
        </p>
      )}

      <p className="auth-switch">
        <span>{t("noAccount")}</span>{" "}
        <Link href="/register">{t("register")}</Link>
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="flow-subtitle">Loading...</p>}>
      <LoginFormContent />
    </Suspense>
  );
}
