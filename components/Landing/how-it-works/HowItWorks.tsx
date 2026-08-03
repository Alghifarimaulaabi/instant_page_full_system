"use client";

import React, { useState } from "react";
import Link from "next/link";

const purposeChips = ["Produk", "Jasa", "Event", "Kelas", "Campaign"];
const goalChips = ["Leads", "Sales", "Booking", "Ticketing"];

function SelectableChips({
  chips,
  activeChip,
  onSelect,
}: {
  chips: string[];
  activeChip: string;
  onSelect: (chip: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => {
        const isActive = activeChip === chip;
        return (
          <button
            key={chip}
            type="button"
            onClick={() => onSelect(chip)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-[#12352A] text-white shadow-xs"
                : "bg-[#F7F4EC] text-[#5B6B63] hover:text-[#12352A] hover:bg-[#EAE5D9] border border-[var(--ip-border)]"
            }`}
          >
            {chip}
          </button>
        );
      })}
    </div>
  );
}

export function HowItWorks() {
  const [activePurpose, setActivePurpose] = useState("Produk");
  const [activeGoal, setActiveGoal] = useState("Leads");

  return (
    <section id="fitur" className="bg-[var(--ip-background)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1E9E6A]/10 text-[#1E9E6A] border border-[#1E9E6A]/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#1E9E6A]" />
            Cara Kerja
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#12352A] mb-4">
            Tiga Langkah Mudah
          </h2>

          <p className="text-base sm:text-lg text-[#5B6B63] leading-relaxed max-w-2xl mx-auto">
            Jawab dua pertanyaan, dan kami akan merekomendasikan template terbaik
            untuk bisnis Anda.
          </p>
        </div>

        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Purpose Question */}
          <div className="bg-white border border-[var(--ip-border)] rounded-2xl p-6 shadow-sm h-full flex flex-col">
            {/* Step Number */}
            <div className="w-8 h-8 rounded-full bg-[#1E9E6A]/10 text-[#1E9E6A] font-bold text-sm flex items-center justify-center mb-4 flex-shrink-0">
              1
            </div>

            {/* Question */}
            <h3 className="text-base font-bold text-[#12352A] mb-4">
              Mau bikin landing page buat apa nih?
            </h3>

            {/* Selectable Chips */}
            <div className="mt-auto">
              <SelectableChips
                chips={purposeChips}
                activeChip={activePurpose}
                onSelect={setActivePurpose}
              />
            </div>
          </div>

          {/* Card 2: Goal Question */}
          <div className="bg-white border border-[var(--ip-border)] rounded-2xl p-6 shadow-sm h-full flex flex-col">
            {/* Step Number */}
            <div className="w-8 h-8 rounded-full bg-[#1E9E6A]/10 text-[#1E9E6A] font-bold text-sm flex items-center justify-center mb-4 flex-shrink-0">
              2
            </div>

            {/* Question */}
            <h3 className="text-base font-bold text-[#12352A] mb-4">
              Mau hasilnya kayak gimana sih?
            </h3>

            {/* Selectable Chips */}
            <div className="mt-auto">
              <SelectableChips
                chips={goalChips}
                activeChip={activeGoal}
                onSelect={setActiveGoal}
              />
            </div>
          </div>

          {/* Card 3: Dark Recommendation Card */}
          <div className="bg-[#12352A] rounded-2xl p-6 shadow-sm h-full flex flex-col">
            {/* Step Number */}
            <div className="w-8 h-8 rounded-full bg-white/15 text-white font-bold text-sm flex items-center justify-center mb-4 flex-shrink-0">
              3
            </div>

            {/* Recommendation Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#1E9E6A] text-white mb-3 w-fit">
              ✨ Rekomendasi Anda
            </div>

            {/* Heading */}
            <h3 className="text-xl font-extrabold text-white mb-2">
              Template {activeGoal === "Leads" ? "Lead Capture" : activeGoal === "Sales" ? "Sales Page" : activeGoal === "Booking" ? "Booking Form" : "Ticketing"}{" "}
              {activePurpose}
            </h3>

            {/* Description */}
            <p className="text-sm text-white/70 leading-relaxed mb-6 flex-1">
              Berdasarkan pilihan Anda, template ini dirancang khusus untuk
              {activeGoal === "Leads"
                ? ` mengumpulkan leads ${activePurpose.toLowerCase()}`
                : activeGoal === "Sales"
                  ? ` meningkatkan penjualan ${activePurpose.toLowerCase()}`
                  : activeGoal === "Booking"
                    ? ` menerima booking ${activePurpose.toLowerCase()}`
                    : ` mengelola ticketing ${activePurpose.toLowerCase()}`}{" "}
              dengan konversi tinggi.
            </p>

            {/* CTA Button */}
            <Link
              href="/register"
              className="w-full bg-[#1E9E6A] hover:bg-[#178458] text-white px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-200 text-center mt-auto block"
            >
              Mulai dengan Template Ini →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
