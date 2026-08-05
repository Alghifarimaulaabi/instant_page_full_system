"use client";

import React from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="3" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    ),
    title: "Lebih Fokus",
    description:
      "Satu halaman, satu tujuan. Pengunjung langsung tahu apa yang Anda tawarkan tanpa distraksi navigasi yang membingungkan.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 3a15.3 15.3 0 014 9 15.3 15.3 0 01-4 9 15.3 15.3 0 01-4-9 15.3 15.3 0 014-9z"
        />
      </svg>
    ),
    title: "vs Website",
    description:
      "Website butuh banyak halaman dan maintenance. Landing page cukup satu halaman yang langsung menghasilkan konversi.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"
        />
      </svg>
    ),
    title: "vs Sosmed",
    description:
      "Sosial media algoritmanya berubah terus. Landing page milik Anda sendiri, stabil, dan bisa dikustomisasi sepenuhnya.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"
        />
      </svg>
    ),
    title: "vs Linktree",
    description:
      "Linktree hanya kumpulan tautan. Landing page punya storytelling, visual menarik, dan formulir kontak langsung.",
  },
];

export function WhyLandingPage() {
  return (
    <section id="tentang" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1E9E6A]/10 text-[#1E9E6A] border border-[#1E9E6A]/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#1E9E6A]" />
            Kenapa Landing Page?
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#12352A] mb-4">
            Kenapa Bisnis Anda Butuh
            <br className="hidden sm:block" /> Landing Page?
          </h2>

          <p className="text-base sm:text-lg text-[#5B6B63] leading-relaxed max-w-2xl mx-auto">
            Landing page dirancang untuk satu tujuan: mengubah pengunjung menjadi
            pelanggan. Lebih fokus, lebih cepat, lebih efektif.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-[var(--ip-border)] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col h-full"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-[#1E9E6A]/10 text-[#1E9E6A] flex items-center justify-center mb-4 flex-shrink-0">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#12352A] mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#5B6B63] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyLandingPage;
