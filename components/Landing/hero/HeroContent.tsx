"use client";

import React from "react";
import Link from "next/link";
import CategoryPills from "./CategoryPills";

export function HeroContent() {
  return (
    <div className="flex flex-col items-start space-y-6 text-left max-w-xl">
      {/* Small green badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1E9E6A]/10 text-[#1E9E6A] border border-[#1E9E6A]/20">
        <span className="w-2 h-2 rounded-full bg-[#1E9E6A] animate-pulse" />
        Solusi Landing Page UMKM & Profesional
      </div>

      {/* Large bold headline (3 lines) */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#12352A] leading-[1.12]">
        Buat Landing Page<br />
        Bisnis Siap Promosi<br />
        Dalam Hitungan Menit
      </h1>

      {/* Short description */}
      <p className="text-base sm:text-lg text-[#5B6B63] leading-relaxed font-normal">
        Pilih jenis bisnis Anda, kustomisasi konten dengan editor visual instan, dan siap terima pemesanan pelanggan langsung via WhatsApp.
      </p>

      {/* Two CTA buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full pt-1">
        <Link
          href="/register"
          className="bg-[#12352A] hover:bg-[#0F2A22] text-white px-7 py-3.5 rounded-2xl font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg text-center flex items-center justify-center gap-2"
        >
          <span>Mulai Buat Situs</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
        <Link
          href="#demo"
          className="bg-white hover:bg-[#F7F4EC] text-[#12352A] border border-[var(--ip-border)] px-7 py-3.5 rounded-2xl font-bold text-base transition-all duration-200 text-center"
        >
          Lihat Demo
        </Link>
      </div>

      {/* Small checklist text */}
      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-semibold text-[#5B6B63] pt-1">
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-[#1E9E6A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Tanpa Coding
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-[#1E9E6A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Siap 5 Menit
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-[#1E9E6A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Gratis 14 Hari
        </span>
      </div>

      {/* Category Pills */}
      <div className="w-full pt-2">
        <span className="block text-xs font-bold text-[#5B6B63] uppercase tracking-wider mb-2">
          Kategori Bisnis Populer:
        </span>
        <CategoryPills />
      </div>
    </div>
  );
}

export default HeroContent;
