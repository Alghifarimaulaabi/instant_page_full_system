"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

      // Auto login after successful registration
      const loginRes = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (loginRes?.error) {
        router.push("/login?message=Akun+berhasil+dibuat,+silakan+login.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat pendaftaran.");
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
          Buat Akun Baru
        </h1>
        <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
          Mulai buat situs bisnis impian Anda dalam hitungan menit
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
            Nama Lengkap
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none transition-all"
            style={{
              borderColor: "var(--ip-border)",
              backgroundColor: "var(--ip-surface)",
            }}
          />
        </div>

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

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--ip-foreground)" }}>
            Kata Sandi (Minimal 6 karakter)
          </label>
          <input
            type="password"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 rounded-lg font-medium text-sm text-white shadow hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
          style={{ backgroundColor: "var(--ip-secondary)" }}
        >
          {loading ? "Mendaftar..." : "Daftar Akun Gratis"}
        </button>
      </form>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t" style={{ borderColor: "var(--ip-border)" }} />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="px-2" style={{ backgroundColor: "var(--ip-surface)", color: "var(--ip-muted)" }}>
            Atau daftar dengan
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="w-full py-2.5 px-4 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 hover:bg-black/5 transition-all cursor-pointer"
        style={{ borderColor: "var(--ip-border)" }}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        Google
      </button>

      <p className="text-center text-sm" style={{ color: "var(--ip-muted)" }}>
        Sudah punya akun?{" "}
        <Link href="/login" className="font-semibold hover:underline" style={{ color: "var(--ip-primary)" }}>
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
