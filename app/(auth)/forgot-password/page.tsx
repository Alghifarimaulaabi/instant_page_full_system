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
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
          Lupa Kata Sandi?
        </h1>
        <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
          Masukkan email Anda untuk menerima petunjuk pemulihan kata sandi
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
            Petunjuk reset kata sandi telah dikirim ke <strong>{email}</strong> jika terdaftar di sistem kami.
          </div>
          <Link
            href="/login"
            className="inline-block font-semibold text-sm hover:underline"
            style={{ color: "var(--ip-primary)" }}
          >
            &larr; Kembali ke Halaman Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
              Alamat Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) {
                  e.preventDefault();
                  handleSubmit(e as unknown as React.FormEvent);
                }
              }}
              placeholder="nama@email.com"
              className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
              style={{
                borderColor: "var(--ip-border)",
                backgroundColor: "var(--ip-surface)",
              }}
            />
            <p className="text-[10px] mt-1" style={{ color: "var(--ip-muted)" }}>
              Tekan Enter untuk mengirim
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg font-medium text-sm text-white shadow hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            {loading ? "Memproses..." : "Kirim Link Pemulihan"}
          </button>

          <div className="text-center pt-2">
            <Link
              href="/login"
              className="text-xs font-semibold hover:underline"
              style={{ color: "var(--ip-muted)" }}
            >
              Kembali ke Login
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
