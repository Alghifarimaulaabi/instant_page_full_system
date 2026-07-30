"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { HeroSection } from "@/components/marketing/hero-section";
import { ArrowRight, Sparkles, ShieldCheck, Zap, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/Layout/Navbar";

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
      <Navbar />
      {/* Main Content */}
      <main className="flex-1">
        {/* Premium Hero Section */}
        <HeroSection isLoggedIn={isLoggedIn} />

        {/* Feature Highlights Grid */}
        <section id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 border-t border-black/5">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span 
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border"
              style={{
                backgroundColor: "var(--ip-surface)",
                borderColor: "var(--ip-border)",
                color: "var(--ip-secondary)",
              }}
            >
              Keunggulan Utama
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: "var(--ip-primary)" }}>
              Semua yang kamu butuhkan untuk promosi yang menghasilkan
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-left w-full">
            <div
              className="p-6 rounded-2xl border shadow-2xs space-y-3 transition-all hover:shadow-md hover:border-black/20"
              style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: "var(--ip-primary)" }}
              >
                <Zap className="w-5 h-5 text-amber-300" />
              </div>
              <h3 className="font-bold text-lg" style={{ color: "var(--ip-primary)" }}>
                Wizard Cerdas
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ip-muted)" }}>
                Isi tipe bisnis Anda dan biarkan sistem menyiapkan struktur konten awal terbaik tanpa kebingungan.
              </p>
            </div>

            <div
              className="p-6 rounded-2xl border shadow-2xs space-y-3 transition-all hover:shadow-md hover:border-black/20"
              style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: "var(--ip-secondary)" }}
              >
                <Sparkles className="w-5 h-5 text-emerald-100" />
              </div>
              <h3 className="font-bold text-lg" style={{ color: "var(--ip-primary)" }}>
                Editor Live Visual
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ip-muted)" }}>
                Sunting teks, gambar, dan warna dengan autosave otomatis tersimpan aman di sistem kami.
              </p>
            </div>

            <div
              className="p-6 rounded-2xl border shadow-2xs space-y-3 transition-all hover:shadow-md hover:border-black/20"
              style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: "var(--ip-primary)" }}
              >
                <MessageSquare className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="font-bold text-lg" style={{ color: "var(--ip-primary)" }}>
                Lead Capture & WA Instan
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ip-muted)" }}>
                Tangkap pesan calon pelanggan dan tindak lanjuti pesan masuk secara langsung via WhatsApp.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="py-8 text-center text-sm border-t"
        style={{ borderColor: "var(--ip-border)", color: "var(--ip-muted)" }}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold">
            <span style={{ color: "var(--ip-primary)" }}>instan</span>
            <span style={{ color: "var(--ip-secondary)" }}>.page</span>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} InstanPage. Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

