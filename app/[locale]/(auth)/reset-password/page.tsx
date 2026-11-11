"use client";

import React, { useState, useEffect, Suspense } from "react";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Link } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import PasswordInput from "@/components/ui/PasswordInput";

function ResetPasswordContent() {
  const router = useRouter();
  const t = useTranslations("Auth");
  const { data: session, status } = useSession();
  const searchParams = useSearchParams();
  const tokenFromUrl = searchParams.get("token") || "";
  const emailFromUrl = searchParams.get("email") || "";

  const [email, setEmail] = useState(emailFromUrl);
  const [token, setToken] = useState(tokenFromUrl);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      router.replace("/dashboard");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <>
        <span className="eyebrow">{t("reset.eyebrow")}</span>
        <h1>{t("reset.title")}</h1>
        <p className="flow-subtitle">{t("checkingSession")}</p>
      </>
    );
  }

  if (status === "authenticated" && session?.user) {
    return (
      <>
        <span className="eyebrow">{t("reset.eyebrow")}</span>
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
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedToken = token.trim();

    if (!trimmedEmail || !trimmedToken) {
      setError(t("reset.errMissingToken"));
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

    if (password !== confirmPassword) {
      setError(t("reset.errPasswordMismatch"));
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          token: trimmedToken,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error?.message || t("reset.errFailed"));
        setLoading(false);
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError(t("reset.errConnection"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">{t("reset.eyebrow")}</span>
      <h1>{t("reset.title")}</h1>
      <p className="flow-subtitle">{t("reset.subtitle")}</p>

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

      {submitted ? (
        <div className="space-y-4 text-center mt-4">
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
            {t("reset.success")}
          </div>
          <div className="pt-2">
            <Link
              href="/login"
              className="btn btn-primary auth-submit inline-block text-center"
            >
              {t("reset.loginWithNew")}
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {!emailFromUrl && (
            <label>
              <span>
                {t("reset.emailLabel")}{" "}
                <span className="text-rose-500" aria-hidden="true">*</span>
              </span>
              <input
                type="email"
                name="email"
                required
                aria-required="true"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
              />
            </label>
          )}

          {!tokenFromUrl && (
            <label>
              <span>
                {t("reset.tokenLabel")}{" "}
                <span className="text-rose-500" aria-hidden="true">*</span>
              </span>
              <input
                type="text"
                name="token"
                required
                aria-required="true"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={t("reset.tokenPlaceholder")}
              />
            </label>
          )}

          <label>
            <span>
              {t("reset.passwordLabel")}{" "}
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
              {t("reset.confirmLabel")}{" "}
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
            {loading ? t("reset.submitting") : t("reset.submit")}
          </button>

          <div className="auth-switch text-center">
            <Link href="/login">{t("reset.cancelBack")}</Link>
          </div>
        </form>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="flow-subtitle">Loading...</p>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
