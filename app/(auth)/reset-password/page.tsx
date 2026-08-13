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
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
          Atur Ulang Kata Sandi
        </h1>
        <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
          Masukkan kata sandi baru untuk akun Anda
        </p>
      </div>

      {error && (
        <div
          className="p-3 rounded-lg text-sm border font-medium"
          style={{
            backgroundColor: "rgba(210, 74, 67, 0.08)",
            borderColor: "var(--ip-error)",
            color: "var(--ip-error)",
          }}
        >
          {error}
        </div>
      )}

      {submitted ? (
        <div className="space-y-4 text-center">
          <div
            className="p-4 rounded-xl text-sm border font-medium"
            style={{
              backgroundColor: "rgba(30, 158, 106, 0.08)",
              borderColor: "var(--ip-success)",
              color: "var(--ip-success)",
            }}
          >
            Kata sandi Anda telah berhasil diperbarui.
          </div>
          <Link
            href="/login"
            className="inline-block font-semibold text-sm hover:underline"
            style={{ color: "var(--ip-primary)" }}
          >
            Masuk dengan Kata Sandi Baru &rarr;
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {!emailFromUrl && (
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
                Alamat Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
                style={{
                  borderColor: "var(--ip-border)",
                  backgroundColor: "var(--ip-surface)",
                }}
              />
            </div>
          )}

          {!tokenFromUrl && (
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
                Token Reset
              </label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Masukkan token reset"
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
                style={{
                  borderColor: "var(--ip-border)",
                  backgroundColor: "var(--ip-surface)",
                }}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
              Kata Sandi Baru
            </label>
            <PasswordInput
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
              style={{
                borderColor: "var(--ip-border)",
                backgroundColor: "var(--ip-surface)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
              Konfirmasi Kata Sandi Baru
            </label>
            <PasswordInput
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
              style={{
                borderColor: "var(--ip-border)",
                backgroundColor: "var(--ip-surface)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg font-medium text-sm text-white shadow hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            {loading ? "Memproses..." : "Simpan Kata Sandi Baru"}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center py-4">Memuat...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
