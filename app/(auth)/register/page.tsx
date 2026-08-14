"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import PasswordInput from "@/components/ui/PasswordInput";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error?.message || "Gagal membuat akun.");
        setLoading(false);
        return;
      }

      router.push("/login?message=Pendaftaran+berhasil.+Silakan+masuk.");
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat pendaftaran.");
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (err) {
      console.error(err);
      setError("Login Google gagal. Silakan coba lagi.");
      setGoogleLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">Daftar</span>
      <h1>Bikin akun Instan[page].</h1>
      <p className="flow-subtitle">
        Bikin akun dulu biar template kamu bisa disimpan.
      </p>

      {error && (
        <div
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
          <span>Nama</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap kamu"
          />
        </label>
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
            autoComplete="new-password"
            required
            minLength={6}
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
          {loading ? "Mendaftar..." : "Daftar"}
        </button>
      </form>

      <p className="auth-support">
        Setelah login, kamu bisa lanjut edit dan publish landing page kamu.
      </p>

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
          Login Google belum tersedia. Daftar dengan email &amp; password.
        </p>
      )}

      <p className="auth-switch">
        <span>Sudah punya akun?</span>{" "}
        <Link href="/login">Masuk</Link>
      </p>
    </>
  );
}
