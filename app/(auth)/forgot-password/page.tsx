"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending email verification link
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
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
              placeholder="nama@email.com"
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
            {loading ? "Sending..." : "Kirim Link Pemulihan"}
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
