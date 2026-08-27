"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PasswordInput from "@/components/ui/PasswordInput";

function ResetPasswordContent() {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    if (!token || !email) {
      setError("Token atau email tidak ditemukan. Gunakan link dari email Anda.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error?.message || "Gagal memperbarui kata sandi.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat memperbarui kata sandi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">Atur Ulang Kata Sandi</span>
      <h1>Atur Ulang Kata Sandi</h1>
      <p className="flow-subtitle">
        Masukkan kata sandi baru untuk akun Anda.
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
            Kata sandi Anda telah berhasil diperbarui. Silakan masuk menggunakan kata sandi baru.
          </div>
          <div className="pt-2">
            <Link
              href="/login"
              className="btn btn-primary auth-submit inline-block text-center"
            >
              Masuk dengan Kata Sandi Baru &rarr;
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {!emailFromUrl && (
            <label>
              <span>Alamat Email</span>
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
              />
            </label>
          )}

          {!tokenFromUrl && (
            <label>
              <span>Token Reset</span>
              <input
                type="text"
                name="token"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Masukkan token reset"
              />
            </label>
          )}

          <label>
            <span>Kata Sandi Baru</span>
            <PasswordInput
              variant="auth"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          <label>
            <span>Konfirmasi Kata Sandi Baru</span>
            <PasswordInput
              variant="auth"
              required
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
            {loading ? "Memproses..." : "Simpan Kata Sandi Baru"}
          </button>

          <div className="auth-switch text-center">
            <Link href="/login">
              &larr; Batal dan Kembali ke Login
            </Link>
          </div>
        </form>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center py-4">Memuat...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
