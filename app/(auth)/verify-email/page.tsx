"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "email Anda";

  return (
    <div className="space-y-6 text-center">
      <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center text-2xl" style={{ backgroundColor: "rgba(30, 158, 106, 0.1)", color: "var(--ip-secondary)" }}>
        📩
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
          Cek Email Anda
        </h1>
        <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
          Kami telah mengirimkan tautan konfirmasi verifikasi ke alamat email <strong>{email}</strong>.
        </p>
      </div>

      <div
        className="p-4 rounded-xl text-xs border"
        style={{
          backgroundColor: "var(--ip-background)",
          borderColor: "var(--ip-border)",
          color: "var(--ip-foreground)",
        }}
      >
        Silakan klik tautan di dalam email tersebut untuk memverifikasi akun Anda dan melanjutkan ke Dashboard.
      </div>

      <div className="pt-2">
        <Link
          href="/login"
          className="inline-block font-semibold text-sm hover:underline"
          style={{ color: "var(--ip-primary)" }}
        >
          &larr; Kembali ke Halaman Login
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
