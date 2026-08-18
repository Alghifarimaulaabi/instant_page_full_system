"use client";

import React, { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import PasswordInput from "@/components/ui/PasswordInput";

function getAuthErrorMessage(errorCode: string | null, errorCodeDetail?: string | null): string | null {
  if (!errorCode) return null;

  if (errorCode === "CredentialsSignin") {
    if (errorCodeDetail === "no_password") {
      return "Akun Google ini belum memiliki kata sandi email. Login dengan Google, lalu atur kata sandi di Pengaturan.";
    }
    return "Email atau kata sandi tidak cocok. Silakan coba lagi.";
  }

  if (errorCode === "OAuthAccountNotLinked") {
    return "Email sudah terdaftar dengan metode login lain. Gunakan email & password.";
  }

  if (errorCode === "Configuration") {
    return "Login Google belum dikonfigurasi. Hubungi administrator.";
  }

  if (errorCode.startsWith("OAuth")) {
    return "Login Google gagal. Silakan coba lagi atau gunakan email & password.";
  }

  return "Login gagal. Silakan coba lagi.";
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [googleAvailable, setGoogleAvailable] = useState(true);

  useEffect(() => {
    fetch("/api/auth/oauth-status")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setGoogleAvailable(data.data.google);
      })
      .catch(() => setGoogleAvailable(false));
  }, []);

  const urlErrorCode = searchParams.get("error");
  const urlErrorDetail = searchParams.get("code");
  const urlErrorMessage = getAuthErrorMessage(urlErrorCode, urlErrorDetail);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
        callbackUrl,
      });

      if (!res) {
        setError("Gagal memproses login. Silakan muat ulang halaman dan coba lagi.");
        return;
      }

      if (res.error || !res.url) {
        setError(
          getAuthErrorMessage(res.error ?? "CredentialsSignin", res.code) ||
            "Email atau kata sandi tidak cocok. Silakan coba lagi."
        );
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat membuat sesi login.");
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
      setError("Login Google gagal. Silakan coba lagi.");
      setGoogleLoading(false);
    }
  };

  const handleSwitchAccount = async () => {
    await signOut({ redirect: false });
    router.refresh();
  };

  const message = searchParams.get("message");
  const loggedOut = searchParams.get("loggedOut") === "1";
  const displayError = error || urlErrorMessage;

  if (status === "authenticated" && session) {
    return (
      <>
        <span className="eyebrow">Masuk</span>
        <h1>Anda sudah login.</h1>
        <p className="flow-subtitle">
          Sesi aktif sebagai <strong>{session.user?.email}</strong>.
        </p>
        <div className="flex flex-col gap-3 mt-6">
          <Link href="/dashboard" className="btn btn-primary auth-submit text-center">
            Lanjut ke Dashboard
          </Link>
          <button
            type="button"
            className="btn btn-secondary auth-submit"
            onClick={handleSwitchAccount}
          >
            Ganti akun / Keluar
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <span className="eyebrow">Masuk</span>
      <h1>Masuk ke akun kamu.</h1>
      <p className="flow-subtitle">
        Lanjutkan mengelola dan publish landing page kamu.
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
          Anda telah keluar. Silakan masuk kembali.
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
          <Link href="/forgot-password">Lupa password?</Link>
        </div>
        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={loading}
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>

      <div className="auth-divider">
        <span>atau</span>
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
          <span>{googleLoading ? "Mengarahkan ke Google..." : "Lanjut dengan Google"}</span>
        </button>
      ) : (
        <p className="text-xs text-center" style={{ color: "var(--ip-muted)" }}>
          Login Google belum tersedia. Gunakan email &amp; password.
        </p>
      )}

      <p className="auth-switch">
        <span>Belum punya akun?</span>{" "}
        <Link href="/register">Daftar</Link>
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="flow-subtitle">Memuat...</p>}>
      <LoginFormContent />
    </Suspense>
  );
}
