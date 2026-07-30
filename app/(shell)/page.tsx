"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <div
      className="min-h-screen flex flex-col justify-between"
      style={{
        backgroundColor: "var(--ip-background)",
        color: "var(--ip-foreground)",
      }}
    >
      {/* Header / Navigation */}
      <header className="px-6 py-5 max-w-6xl mx-auto w-full flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            i
          </span>
          <span style={{ color: "var(--ip-primary)" }}>instan</span>
          <span style={{ color: "var(--ip-secondary)" }}>.page</span>
        </Link>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg font-medium text-sm text-white shadow hover:opacity-95 transition-all"
              style={{ backgroundColor: "var(--ip-primary)" }}
            >
              Ke Dashboard &rarr;
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg font-medium text-sm hover:opacity-80 transition-all"
                style={{ color: "var(--ip-primary)" }}
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg font-medium text-sm text-white shadow hover:opacity-95 transition-all"
                style={{ backgroundColor: "var(--ip-secondary)" }}
              >
                Daftar Gratis
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 py-16 text-center space-y-8 flex-1 flex flex-col justify-center items-center">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border shadow-xs"
          style={{
            backgroundColor: "var(--ip-surface)",
            borderColor: "var(--ip-border)",
            color: "var(--ip-secondary)",
          }}
        >
          ✨ Solusi Landing Page UMKM & Profesional
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight"
          style={{ color: "var(--ip-primary)" }}
        >
          Buat Landing Page Bisnis Siap Promosi dalam Hitungan Menit
        </h1>

        <p
          className="text-base sm:text-lg md:text-xl max-w-2xl font-normal leading-relaxed"
          style={{ color: "var(--ip-muted)" }}
        >
          Pilih tipe bisnis Anda, kustomisasi konten dengan editor visual instan, dan terima pemesanan pelanggan langsung via WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full justify-center max-w-md">
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="px-8 py-3.5 rounded-xl font-semibold text-base text-white shadow-lg hover:opacity-95 transition-all text-center"
              style={{ backgroundColor: "var(--ip-secondary)" }}
            >
              Kelola Situs Anda
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="px-8 py-3.5 rounded-xl font-semibold text-base text-white shadow-lg hover:opacity-95 transition-all text-center"
                style={{ backgroundColor: "var(--ip-secondary)" }}
              >
                Mulai Buat Situs Gratis
              </Link>
              <Link
                href="/login"
                className="px-8 py-3.5 rounded-xl font-semibold text-base border shadow-xs hover:bg-black/5 transition-all text-center"
                style={{
                  borderColor: "var(--ip-border)",
                  color: "var(--ip-primary)",
                  backgroundColor: "var(--ip-surface)",
                }}
              >
                Masuk ke Akun
              </Link>
            </>
          )}
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-3 gap-6 pt-16 text-left w-full">
          <div
            className="p-6 rounded-2xl border shadow-xs space-y-2"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <div className="text-2xl">⚡</div>
            <h3 className="font-bold text-base" style={{ color: "var(--ip-primary)" }}>
              Wizard Cerdas
            </h3>
            <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
              Isi tipe bisnis Anda dan biarkan sistem menyiapkan struktur konten awal terbaik.
            </p>
          </div>

          <div
            className="p-6 rounded-2xl border shadow-xs space-y-2"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <div className="text-2xl">🎨</div>
            <h3 className="font-bold text-base" style={{ color: "var(--ip-primary)" }}>
              Editor Live Puck
            </h3>
            <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
              Sunting teks, gambar, dan warna dengan autosave otomatis tersimpan aman di database.
            </p>
          </div>

          <div
            className="p-6 rounded-2xl border shadow-xs space-y-2"
            style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
          >
            <div className="text-2xl">📩</div>
            <h3 className="font-bold text-base" style={{ color: "var(--ip-primary)" }}>
              Lead Capture & WA
            </h3>
            <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
              Tangkap pesan calon pelanggan dan tindak lanjuti secara langsung via WhatsApp.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="py-8 text-center text-sm border-t"
        style={{ borderColor: "var(--ip-border)", color: "var(--ip-muted)" }}
      >
        &copy; {new Date().getFullYear()} InstanPage. Hak Cipta Dilindungi.
      </footer>
    </div>
  );
}
