"use client";

import React from "react";
import Image from "next/image";
import FloatingStatCard from "./FloatingStatCard";

export function HeroImage() {
  return (
    <div className="relative w-full max-w-md lg:max-w-lg mx-auto flex justify-center items-center py-6">
      {/* Background Subtle Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#1E9E6A]/15 to-[#34C285]/20 rounded-3xl blur-2xl transform scale-95" />

      {/* Static Portrait Image Wrapper */}
      <div className="relative z-10 w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#12352A]/5 aspect-[4/5] sm:aspect-[3/4]">
        <Image
          src="/assets/hero-business-owner.png"
          alt="Pemilik Usaha Menggunakan InstanPage"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Top-Left Floating Stat Card */}
      <FloatingStatCard
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        }
        value="99.4%"
        sublabel="+12%"
        label="Konversi Penjualan"
        positionClass="top-6 -left-3 sm:-left-6"
        animationClass="animate-float-slow"
      />

      {/* Bottom-Right Floating Stat Card */}
      <FloatingStatCard
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        value="< 5 Menit"
        sublabel="Instan"
        label="Situs Siap Tayang"
        positionClass="bottom-8 -right-3 sm:-right-6"
        animationClass="animate-float-slow-reverse"
      />
    </div>
  );
}

export default HeroImage;
