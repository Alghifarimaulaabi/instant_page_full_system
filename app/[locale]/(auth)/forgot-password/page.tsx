"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error?.message || "Gagal memproses permintaan reset kata sandi.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat meminta reset kata sandi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span className="eyebrow">Pemulihan Akun</span>
      <h1>Lupa Kata Sandi?</h1>
      <p className="flow-subtitle">
        Masukkan email Anda untuk menerima tautan pemulihan kata sandi.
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
            Petunjuk reset kata sandi telah dikirim ke <strong>{email}</strong> jika email terdaftar di sistem kami.
          </div>
          <div className="pt-2">
            <Link
              href="/login"
              className="btn btn-primary auth-submit inline-block text-center"
            >
              &larr; Kembali ke Halaman Login
            </Link>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Alamat Email</span>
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

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? "Memproses..." : "Kirim Link Pemulihan"}
          </button>

          <div className="auth-switch text-center">
            <Link href="/login">
              &larr; Kembali ke Login
            </Link>
          </div>
        </form>
      )}
    </>
  );
}
