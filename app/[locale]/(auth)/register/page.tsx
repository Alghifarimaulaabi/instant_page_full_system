"use client";

import React, { useState, useEffect } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/routing";
import { signIn, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/ui/PasswordInput";
import { parseLoginRateLimitCode } from "@/lib/auth/login-rate-limit-shared";

export default function RegisterPage() {
  const router = useRouter();
  const t = useTranslations("Auth");
  const { data: session, status } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleAvailable, setGoogleAvailable] = useState(true);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      router.replace("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    fetch("/api/auth/oauth-status")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setGoogleAvailable(data.data.google);
      })
      .catch(() => setGoogleAvailable(false));
  }, []);

  if (status === "loading") {
    return (
      <>
        <span className="eyebrow">{t("register")}</span>
        <h1>{t("registerTitle")}</h1>
        <p className="flow-subtitle">{t("checkingSession")}</p>
      </>
    );
  }

  if (status === "authenticated" && session?.user) {
    return (
      <>
        <span className="eyebrow">{t("register")}</span>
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setError(t("errors.nameRequired"));
      return;
    }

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

    if (password.length < 8) {
      setError(t("errors.passwordMin"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error?.message || t("errors.createAccount"));
        setLoading(false);
        return;
      }

      // Auto sign-in setelah account berhasil dibuat, lalu arahkan ke pemilihan paket
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: trimmedEmail,
        password,
      });

      if (signInRes?.error) {
        if (parseLoginRateLimitCode(signInRes.code) !== null && signInRes.code) {
          router.push(
            `/login?error=CredentialsSignin&code=${encodeURIComponent(signInRes.code)}`
          );
          return;
        }
        router.push(`/login?message=${encodeURIComponent(t("registrationSuccess"))}`);
        return;
      }

      router.push("/choose-plan");
      router.refresh();
    } catch (err) {
      console.error(err);
      setError(t("errors.registrationConnection"));
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      await signIn("google", { callbackUrl: "/choose-plan" });
    } catch (err) {
      console.error(err);
      setError(t("errors.oauthFailed"));
      setGoogleLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">{t("register")}</span>
      <h1>{t("registerTitle")}</h1>
      <p className="flow-subtitle">
        {t("registerSubtitle")}
      </p>

      {error && (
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
          {error}
        </div>
      )}

      <form className="auth-form" id="auth-form" onSubmit={handleSubmit} noValidate>
        <label>
          <span>
            {t("name")} <span className="text-rose-500" aria-hidden="true">*</span>
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("fullNamePlaceholder")}
          />
        </label>
        <label>
          <span>
            Email <span className="text-rose-500" aria-hidden="true">*</span>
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
        <label>
          <span>
            Password <span className="text-rose-500" aria-hidden="true">*</span>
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
        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={loading}
        >
          {loading ? t("registering") : t("register")}
        </button>
      </form>

      <p className="auth-support">
        {t("afterRegister")}
      </p>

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
          {t("googleRegisterUnavailable")}
        </p>
      )}

      <p className="auth-switch">
        <span>{t("hasAccount")}</span>{" "}
        <Link href="/login">{t("login")}</Link>
      </p>
    </>
  );
}
