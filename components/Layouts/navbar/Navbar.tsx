"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import NavMenu from "./NavMenu";
import LanguageSwitcher from "./LanguageSwitcher";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      <div className="bg-white/95 backdrop-blur-md border border-[var(--ip-border)] rounded-full shadow-lg px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-200">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Image
            src="/assets/logo/logo-light.svg"
            alt="InstanPage Logo"
            width={130}
            height={32}
            className="h-7 w-auto object-contain"
            priority
            onError={(e) => {
              // Fallback text if svg image fails to load
              e.currentTarget.style.display = "none";
            }}
          />
        </Link>

        {/* Center: Navigation Menu (Desktop) */}
        <div className="hidden md:flex items-center justify-center">
          <NavMenu />
        </div>

        {/* Right: CTA & Language Switcher (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/register"
            className="bg-[#12352A] hover:bg-[#0F2A22] text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-150 shadow-xs"
          >
            Daftar
          </Link>
          <LanguageSwitcher />
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-full text-[#12352A] hover:bg-[#F7F4EC] transition-colors focus:outline-hidden"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white/98 backdrop-blur-lg border border-[var(--ip-border)] rounded-2xl p-5 shadow-xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <NavMenu isMobile onItemClick={() => setMobileMenuOpen(false)} />
          <div className="pt-2 border-t border-[var(--ip-border)] flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-[#12352A] hover:bg-[#0F2A22] text-white py-2.5 rounded-full font-semibold text-sm transition-all shadow-xs"
            >
              Daftar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
