"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [verifying, setVerifying] = useState(!!token && !!email);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function verify() {
      if (!token || !email) return;
      setVerifying(true);
      setError(null);

      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, email }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setSuccess(true);
        } else {
          setError(data.error?.message || "Gagal memverifikasi email");
        }
      } catch (err) {
        console.error(err);
        setError("Terjadi kesalahan koneksi saat verifikasi email");
      } finally {
        setVerifying(false);
      }
    }

    if (token && email) {
      verify();
    }
  }, [token, email]);

  return (
    <div className="space-y-6 text-center">
      <div
        className="w-12 h-12 rounded-full mx-auto flex items-center justify-center text-2xl"
        style={{
          backgroundColor: success ? "rgba(30, 158, 106, 0.1)" : "rgba(18, 53, 42, 0.1)",
          color: success ? "var(--ip-secondary)" : "var(--ip-primary)",
        }}
      >
        {success ? "✔" : "📩"}
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
          {success ? "Email Berhasil Diverifikasi!" : "Verifikasi Alamat Email"}
        </h1>
        <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
          {email ? (
            <>Status verifikasi email untuk <strong>{email}</strong></>
          ) : (
            "Silakan periksa email Anda untuk mendapatkan tautan verifikasi"
          )}
        </p>
      </div>

      {verifying && (
        <div className="p-4 rounded-xl text-sm font-medium animate-pulse bg-emerald-50 text-emerald-800">
          Memverifikasi token email Anda...
        </div>
      )}

      {error && (
        <div
          className="p-4 rounded-xl text-sm border font-medium"
          style={{
            backgroundColor: "rgba(210, 74, 67, 0.08)",
            borderColor: "var(--ip-error)",
            color: "var(--ip-error)",
          }}
        >
          {error}
        </div>
      )}

      {success && (
        <div
          className="p-4 rounded-xl text-sm border font-medium"
          style={{
            backgroundColor: "rgba(30, 158, 106, 0.08)",
            borderColor: "var(--ip-success)",
            color: "var(--ip-success)",
          }}
        >
          Akun Anda telah aktif dan email Anda terverifikasi dengan sukses.
        </div>
      )}

      <div className="pt-4 flex justify-center gap-3">
        <Link
          href="/login"
          className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow hover:opacity-95 transition-all"
          style={{ backgroundColor: "var(--ip-primary)" }}
        >
          {success ? "Masuk ke Akun Anda" : "Kembali ke Login"}
        </Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-center py-4">Memuat...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
