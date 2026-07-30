"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  LayoutTemplate,
  Zap,
  Globe,
  Check
} from "lucide-react";

interface HeroSectionProps {
  isLoggedIn?: boolean;
}

const CATEGORIES = [
  { label: "Produk", icon: "📦" },
  { label: "Jasa", icon: "🛠️" },
  { label: "Event", icon: "🎟️" },
  { label: "Kelas", icon: "🎓" },
  { label: "Campaign", icon: "🚀" },
];

export function HeroSection({ isLoggedIn = false }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 md:pt-10 md:pb-24 lg:pt-12 lg:pb-28">
      {/* Subtle Background Glow/Gradient matching Ivory & Emerald tones */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div 
          className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: "var(--ip-accent)" }}
        />
        <div 
          className="absolute top-1/2 -left-40 w-[450px] h-[450px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: "var(--ip-secondary)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: Marketing Copy & Conversion CTA
             ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 lg:pr-4">
            
            {/* 1. Eyebrow Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-xs transition-all hover:scale-105"
              style={{
                backgroundColor: "var(--ip-surface)",
                borderColor: "var(--ip-border)",
                color: "var(--ip-primary)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: "var(--ip-secondary)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: "var(--ip-secondary)" }}
                />
              </span>
              <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--ip-secondary)" }} />
              <span>PARTNER PROMOSI ONLINE KAMU</span>
            </div>

            {/* 2. Main Heading */}
            <h1
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.12] text-left"
              style={{ color: "var(--ip-primary)" }}
            >
              Bikin landing page jadi cepat, rapi, dan siap dipromosikan.
            </h1>

            {/* 3. Supporting Description */}
            <p
              className="text-base sm:text-lg text-left max-w-xl font-normal leading-relaxed"
              style={{ color: "var(--ip-muted)" }}
            >
              Pakai Instan[page]. Nggak perlu mulai dari nol. Pilih kebutuhan promosi kamu, lihat rekomendasi template, lalu coba halaman yang cocok untuk bisnismu.
            </p>

            {/* 4. CTA Buttons & Micro-copy */}
            <div className="w-full pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <Link
                  href={isLoggedIn ? "/dashboard" : "/register"}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-base text-white shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
                  style={{ backgroundColor: "var(--ip-secondary)" }}
                >
                  <span>Coba Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#templates"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base border shadow-2xs hover:bg-black/5 transition-all duration-200 active:scale-[0.98]"
                  style={{
                    backgroundColor: "var(--ip-surface)",
                    borderColor: "var(--ip-border)",
                    color: "var(--ip-primary)",
                  }}
                >
                  <LayoutTemplate className="w-4 h-4" style={{ color: "var(--ip-muted)" }} />
                  <span>Lihat Template</span>
                </Link>
              </div>

              {/* Supporting Micro-copy */}
              <div
                className="flex items-center gap-2 text-xs sm:text-sm font-medium pt-1"
                style={{ color: "var(--ip-muted)" }}
              >
                <div className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[10px]" style={{ backgroundColor: "var(--ip-secondary)" }}>
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Tanpa coding. Tanpa ribet. Fokus untuk promosi.</span>
              </div>
            </div>

            {/* 5. Category Pills */}
            <div className="w-full pt-4 border-t border-black/5">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: "var(--ip-muted)" }}>
                Kategori Populer:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                  <span
                    key={cat.label}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border shadow-2xs transition-all hover:border-[var(--ip-secondary)] hover:text-[var(--ip-secondary)] cursor-pointer"
                    style={{
                      backgroundColor: "var(--ip-surface)",
                      borderColor: "var(--ip-border)",
                      color: "var(--ip-primary)",
                    }}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: Visual Showcase Container & Floating Cards
             ========================================================================= */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Media Container Box */}
              <div
                className="relative rounded-2xl lg:rounded-3xl border shadow-2xl overflow-hidden group transition-all duration-300"
                style={{
                  backgroundColor: "var(--ip-surface)",
                  borderColor: "var(--ip-border)",
                }}
              >
                {/* Browser Mockup Top Bar */}
                <div 
                  className="px-4 py-3 border-b flex items-center justify-between"
                  style={{ backgroundColor: "rgba(18, 53, 42, 0.03)", borderColor: "var(--ip-border)" }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-semibold text-emerald-700 uppercase">Live</span>
                  </div>
                </div>

                {/* Hero Showcase Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src="/images/hero-workspace.jpg"
                    alt="Pengusaha menggunakan InstanPage untuk kelola landing page online"
                    fill
                    className="object-cover object-center transform group-hover:scale-[1.02] transition-transform duration-700"
                    priority
                  />
                  {/* Subtle Image Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  
                  {/* Floating Action Tag on Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: "var(--ip-primary)" }}>
                        <Zap className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-none" style={{ color: "var(--ip-primary)" }}>Editor Instan Active</p>
                        <p className="text-[10px] font-medium leading-tight text-slate-500">Siap dipromosikan ke WA & Iklan</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md text-emerald-800 bg-emerald-100 border border-emerald-200">
                      100% Ready
                    </span>
                  </div>
                </div>
              </div>

              {/* =====================================================================
                  FLOATING METRIC CARDS (Dashboard Widgets)
                 ===================================================================== */}

              {/* Card 1: Leads Hari Ini (Top Left / Floating) */}
              <div
                className="absolute -top-6 -left-4 sm:-left-8 p-3.5 sm:p-4 rounded-xl border shadow-xl backdrop-blur-md bg-white/95 flex items-center gap-3.5 z-20 transition-all duration-300 hover:translate-y-[-2px]"
                style={{
                  borderColor: "var(--ip-border)",
                  maxWidth: "210px",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-inner"
                  style={{
                    backgroundColor: "rgba(30, 158, 106, 0.12)",
                    color: "var(--ip-secondary)",
                  }}
                >
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium leading-none" style={{ color: "var(--ip-muted)" }}>
                    Leads hari ini
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
                      324
                    </span>
                    <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full text-emerald-700 bg-emerald-100 border border-emerald-200">
                      +42%
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Sales Minggu Ini (Bottom Right / Floating) */}
              <div
                className="absolute -bottom-6 -right-4 sm:-right-8 p-3.5 sm:p-4 rounded-xl border shadow-xl backdrop-blur-md bg-white/95 flex items-center gap-3.5 z-20 transition-all duration-300 hover:translate-y-[-2px]"
                style={{
                  borderColor: "var(--ip-border)",
                  maxWidth: "210px",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-inner"
                  style={{
                    backgroundColor: "rgba(18, 53, 42, 0.08)",
                    color: "var(--ip-primary)",
                  }}
                >
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium leading-none" style={{ color: "var(--ip-muted)" }}>
                    Sales minggu ini
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-bold tracking-tight" style={{ color: "var(--ip-primary)" }}>
                      Naik
                    </span>
                    <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full text-emerald-700 bg-emerald-100 border border-emerald-200">
                      +187%
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
