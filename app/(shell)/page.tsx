"use client";

import React from "react";
import Navbar from "@/components/Layouts/Navbar'/Navbar";
import Hero from "@/components/Landing/hero/Hero";
import WhyLandingPage from "@/components/Landing/why-landing-page/WhyLandingPage";
import HowItWorks from "@/components/Landing/how-it-works/HowItWorks";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ip-background)] text-[var(--ip-foreground)]">
      {/* Floating Centered Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        <Hero />
        <WhyLandingPage />
        <HowItWorks />
      </main>
    </div>
  );
}
