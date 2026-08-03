"use client";

import React from "react";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export function Hero() {
  return (
    <section className="relative w-full bg-[var(--ip-background)] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex justify-start">
            <HeroContent />
          </div>

          {/* Right Column: Hero Portrait Image & Animated Floating Cards */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
