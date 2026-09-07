"use client";

import React from "react";
import {
  Sparkles,
  CheckCircle2,
  Star,
  Play,
  Phone,
} from "lucide-react";

interface WizardTemplatePreviewProps {
  businessType: string;
  templateVersionId: string;
  layoutAlignment: "left" | "center" | "right";
  siteTitle?: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
}

function isDarkColor(hex?: string): boolean {
  if (!hex) return false;
  const c = hex.replace("#", "");
  if (c.length !== 6 && c.length !== 3) return false;
  const fullHex = c.length === 3 ? c.split("").map((x) => x + x).join("") : c;
  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.55;
}

export default function WizardTemplatePreview({
  businessType,
  templateVersionId,
  layoutAlignment,
  siteTitle,
  primaryColor,
  secondaryColor,
  backgroundColor,
}: WizardTemplatePreviewProps) {
  // Determine template variation:
  // - "v1" & "klinik-hewan" -> Petcare Modern
  // - "v2" & "klinik-hewan" -> Vetcare Pro
  // - "v3" & "klinik-hewan" -> Anabul Clinic & Hospital
  // - "v1" & "klinik-gigi" -> Klinik Gigi Promo
  // - "v2" & "klinik-gigi" -> SmileCare Dental Premium
  // - "kuliner-v1" & "kuliner" -> Lumière Café & Resto
  const isFashionMode = businessType === "fashion" || templateVersionId === "fashion-v1";
  const isKulinerLumiere = businessType === "kuliner" && !isFashionMode;
  const isKlinikGigi = businessType === "klinik-gigi" && !isFashionMode;
  const isSmilecareV2 = isKlinikGigi && templateVersionId === "v2";
  const isKlinikGigiV1 = isKlinikGigi && !isSmilecareV2;
  const isVetcareV2 = businessType === "klinik-hewan" && templateVersionId === "v2" && !isFashionMode;
  const isAnabulV3 = businessType === "klinik-hewan" && templateVersionId === "v3" && !isFashionMode;
  const isPetcareV1 = !isKulinerLumiere && !isKlinikGigi && !isVetcareV2 && !isAnabulV3 && !isFashionMode;

  const displayTitle =
    siteTitle?.trim() ||
    (isFashionMode
      ? "MODE. Atelier"
      : isKulinerLumiere
      ? "Lumière Café & Resto"
      : isSmilecareV2
      ? "SmileCare Dental Clinic"
      : isKlinikGigi
      ? "Klinik Gigi Sehat"
      : isVetcareV2
      ? "VetCare Specialist Clinic"
      : isAnabulV3
      ? "Anabul Hospital & 24H Care"
      : "PetCare Animal Clinic");

  // Derive light tint of secondary for background pills
  const secondaryTint = `${secondaryColor}18`;
  const secondaryBorder = `${secondaryColor}35`;

  // Dynamic colors for Kuliner Lumière & Fashion Mode to react to user-selected color palettes
  const effectiveBg = backgroundColor || (isFashionMode ? "#F6F4F0" : isKulinerLumiere ? "#0B1424" : "#FFFFFF");
  const isDarkBg = isDarkColor(effectiveBg);
  const kulinerText = isDarkBg ? "#F2EBDD" : "#111827";
  const kulinerTextMuted = isDarkBg ? "rgba(242,235,221,0.72)" : "#475569";
  const kulinerBorder = isDarkBg ? "rgba(242,235,221,0.18)" : "rgba(0,0,0,0.12)";
  const kulinerCardBg = isDarkBg ? "rgba(242,235,221,0.06)" : "rgba(0,0,0,0.04)";
  const isPrimaryDark = isDarkColor(primaryColor);

  return (
    <div
      className="w-full rounded-2xl border border-black/15 shadow-md overflow-hidden transition-all duration-300 select-none"
      style={{
        backgroundColor: effectiveBg,
        color: isKulinerLumiere ? kulinerText : "#111827",
      }}
    >
      {/* ───────────────────────────────────────────────────────────── */}
      {/* 1. ANABUL V3: EMERGENCY TOP BANNER                            */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isAnabulV3 && (
        <div
          className="px-4 py-1.5 text-[11px] font-black text-white flex items-center justify-between shadow-xs"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span className="uppercase tracking-wider">
              🚨 Unit Gawat Darurat Hewan & Rawat Inap 24 Jam Siap Tanggap
            </span>
          </div>
          <span className="hidden sm:inline text-[10px] bg-black/25 px-2 py-0.5 rounded-full font-bold">
            Hotline: +62 812-3456-7890
          </span>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 2. HEADER NAVBAR                                              */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="px-4 sm:px-6 py-3 border-b border-black/10 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          {isFashionMode ? (
            <div className="flex items-center gap-1.5">
              <span
                className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase"
                style={{ color: isDarkBg ? "#FFFFFF" : "#1A1918", fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {displayTitle}
              </span>
            </div>
          ) : isKulinerLumiere ? (
            <div className="flex items-center gap-1.5">
              <span className="text-lg">☕</span>
              <span
                className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase"
                style={{ color: kulinerText, fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {displayTitle}
              </span>
            </div>
          ) : isKlinikGigi ? (
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🦷</span>
              <span className="text-xs sm:text-sm font-black tracking-tight" style={{ color: primaryColor }}>
                {displayTitle}
              </span>
            </div>
          ) : isVetcareV2 ? (
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black tracking-wider text-slate-900">
                VET<span style={{ color: primaryColor }}>CARE</span>
              </span>
            </div>
          ) : isAnabulV3 ? (
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🐾</span>
              <span className="text-xs sm:text-sm font-black tracking-tight" style={{ color: primaryColor }}>
                {displayTitle}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black tracking-tight text-slate-900">
                Pet<span style={{ color: primaryColor }}>Care</span>
              </span>
            </div>
          )}
        </div>

        {/* Nav Links (Simulation) */}
        <div
          className="hidden md:flex items-center gap-5 text-[10px] font-bold tracking-[0.14em] uppercase"
          style={{ color: isKulinerLumiere ? kulinerTextMuted : isFashionMode ? (isDarkBg ? "#E6E2D9" : "rgba(26,25,24,0.7)") : "#475569" }}
        >
          {isFashionMode ? (
            <>
              <span className="relative text-[#1A1918] cursor-pointer pb-1 border-b-[1.5px] border-[#1A1918]">HOME</span>
              <span className="hover:text-black cursor-pointer">COLLECTION</span>
              <span className="hover:text-black cursor-pointer">SHOP</span>
              <span className="hover:text-black cursor-pointer">ABOUT</span>
              <span className="hover:text-black cursor-pointer">JOURNAL</span>
            </>
          ) : (
            <>
              <span className="hover:text-black cursor-pointer">Home</span>
              <span className="hover:text-black cursor-pointer">
                {isKulinerLumiere ? "Menu" : isKlinikGigi ? "Layanan Gigi" : "Services"}
              </span>
              <span className="hover:text-black cursor-pointer">
                {isKulinerLumiere ? "About" : isKlinikGigi ? "Dokter Spesialis" : "Doctors"}
              </span>
              <span className="hover:text-black cursor-pointer">
                {isKulinerLumiere ? "Gallery" : "Reviews"}
              </span>
              <span className="hover:text-black cursor-pointer">
                {isKulinerLumiere ? "Reservation" : "Kontak"}
              </span>
            </>
          )}
        </div>

        {/* Action Button */}
        {isFashionMode ? (
          <div className="flex items-center gap-3 text-[#1A1918]">
            <svg className="w-3.5 h-3.5 stroke-[1.8] cursor-pointer hover:opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <svg className="w-3.5 h-3.5 stroke-[1.8] cursor-pointer hover:opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <div className="relative cursor-pointer hover:opacity-70">
              <svg className="w-3.5 h-3.5 stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#1A1918] text-white text-[7px] font-bold flex items-center justify-center">
                2
              </span>
            </div>
          </div>
        ) : isKulinerLumiere ? (
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold shadow-xs transition transform active:scale-95"
            style={{
              border: `1px solid ${primaryColor}`,
              color: isDarkBg ? "#FFFFFF" : primaryColor,
              backgroundColor: `${primaryColor}18`,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Reserve a Table
          </button>
        ) : (
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-xs transition transform active:scale-95"
            style={{ backgroundColor: primaryColor }}
          >
            {isKlinikGigi
              ? "Buat Janji Gigi"
              : isAnabulV3
              ? "Hubungi WA 24 Jam"
              : isVetcareV2
              ? "Book Consult"
              : "Book Now"}
          </button>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 3. HERO SECTION (DYNAMIC BY TEMPLATE & LAYOUT)                */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="p-4 sm:p-6">
        <div
          className={`grid gap-5 items-center ${
            layoutAlignment === "center"
              ? "grid-cols-1 text-center"
              : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {/* Text Column (Left in Right-layout, Right in Left-layout, Centered in Center) */}
          <div
            className={`space-y-3 ${
              layoutAlignment === "left"
                ? "order-2 sm:order-2"
                : layoutAlignment === "right"
                ? "order-1 sm:order-1"
                : "order-1"
            }`}
          >
            {/* Badge pill / Eyebrow */}
            <div
              className={`flex items-center gap-2 ${
                layoutAlignment === "center" ? "justify-center" : ""
              }`}
            >
              {isFashionMode ? (
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase text-[#1A1918]"
                  >
                    NEW COLLECTION
                  </span>
                  <span className="w-8 h-[1px] bg-black/30" />
                </div>
              ) : (
                <span
                  className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full"
                  style={
                    isKulinerLumiere
                      ? {
                          backgroundColor: secondaryTint,
                          color: secondaryColor,
                          border: `1px solid ${secondaryBorder}`,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                        }
                      : {
                          backgroundColor: secondaryTint,
                          color: secondaryColor,
                          border: `1px solid ${secondaryBorder}`,
                        }
                  }
                >
                  <Sparkles className="w-3 h-3" />
                  {isKulinerLumiere && "★ Good Food, Good Mood"}
                  {isSmilecareV2 && "★ Premium Dental Care & Aesthetics"}
                  {isKlinikGigiV1 && "★ Klinik Gigi Terpercaya & Higienis"}
                  {isVetcareV2 && "★ [ About Us ] Premium Pet Health & Surgery"}
                  {isAnabulV3 && "★ Unit Gawat Darurat & Rawat Inap 24 Jam"}
                  {isPetcareV1 && "★ Succesfully treating your friends since 2001"}
                </span>
              )}
            </div>

            {/* Main Headline */}
            <h3
              className="text-lg sm:text-2xl md:text-3xl leading-tight"
              style={{
                color: isKulinerLumiere ? kulinerText : isFashionMode ? (isDarkBg ? "#F6F4F0" : "#1A1918") : "#0f172a",
                fontFamily: isFashionMode ? "'Playfair Display', Georgia, serif" : undefined,
                fontWeight: isFashionMode ? 400 : 900,
                letterSpacing: isFashionMode ? "-0.01em" : undefined,
              }}
            >
              {isFashionMode && (
                <>
                  Elevate Your{" "}
                  <span
                    style={{
                      color: primaryColor,
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontStyle: "italic",
                      fontWeight: 400,
                    }}
                  >
                    Every Moment
                  </span>
                </>
              )}
              {isKulinerLumiere && (
                <>
                  Coffee, Cuisine{" "}
                  <span
                    style={{
                      color: primaryColor,
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 600,
                    }}
                  >
                    & Cozy Vibes
                  </span>
                </>
              )}
              {isSmilecareV2 && (
                <>
                  Your Smile,{" "}
                  <span style={{ color: primaryColor }}>Our Priority</span>
                </>
              )}
              {isKlinikGigiV1 && (
                <>
                  Senyum Sehat,{" "}
                  <span style={{ color: primaryColor }}>Hidup Bahagia</span>
                </>
              )}
              {isVetcareV2 && (
                <>
                  Give your fur-friend{" "}
                  <span style={{ color: primaryColor }}>the care they deserve</span>
                </>
              )}
              {isAnabulV3 && (
                <>
                  Perawatan Medis Lengkap{" "}
                  <span style={{ color: primaryColor }}>& Rawat Inap Anabul</span>
                </>
              )}
              {isPetcareV1 && (
                <>
                  PetCare{" "}
                  <span style={{ color: primaryColor }}>your animal devoted</span>
                </>
              )}
            </h3>

            {/* Subtitle Description */}
            <p
              className={`text-[11px] sm:text-xs leading-relaxed max-w-md ${
                layoutAlignment === "center" ? "mx-auto text-center" : ""
              }`}
              style={{ color: isKulinerLumiere ? kulinerTextMuted : isFashionMode ? (isDarkBg ? "#E6E2D9" : "rgba(26,25,24,0.60)") : "#475569" }}
            >
              {isFashionMode &&
                "Timeless style crafted for confidence, designed for every you."}
              {isKulinerLumiere &&
                "Nikmati perpaduan rasa, tekstur, dan pilihan hidangan inovatif, dalam suasana yang hangat dan bersahabat."}
              {isSmilecareV2 &&
                "Experience stress-free, world-class dental care with board-certified dentists, modern technology, and friendly service."}
              {isKlinikGigiV1 &&
                "Kami memberikan perawatan gigi terbaik dengan teknologi modern, behel ortodonti, scaling, dan dokter gigi ramah."}
              {isVetcareV2 &&
                "We make consult a fun, loving, and stress-free experience both human & animal with state-of-the-art diagnostics."}
              {isAnabulV3 &&
                "Dokter hewan jaga 24 jam dengan fasilitas ICU hewan, sterilisasi bedah modern, rawat inap higienis, dan respons WA cepat."}
              {isPetcareV1 &&
                "From routine checkups to specialist care, we cover every need your pet may have under one roof with love & gentle touch."}
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex items-center gap-2.5 pt-1 ${
                layoutAlignment === "center" ? "justify-center" : ""
              }`}
            >
              {isFashionMode && (
                <>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-xs text-[10px] sm:text-xs font-bold shadow-md transition"
                    style={{
                      backgroundColor: secondaryColor,
                      color: "#FFFFFF",
                    }}
                  >
                    SHOP NOW ↗
                  </button>
                  <span
                    className="text-[10px] sm:text-xs font-bold border-b cursor-pointer pb-0.5"
                    style={{ borderColor: primaryColor, color: primaryColor }}
                  >
                    EXPLORE COLLECTION
                  </span>
                </>
              )}
              {isKulinerLumiere && (
                <>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold shadow-md transition transform active:scale-95"
                    style={{
                      backgroundColor: primaryColor,
                      color: isPrimaryDark ? "#FFFFFF" : "#0F172A",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                    }}
                  >
                    Explore Menu
                  </button>
                  <button
                    type="button"
                    className="px-3.5 py-2 rounded-full text-[10px] sm:text-xs font-bold shadow-xs"
                    style={{
                      border: `1px solid ${kulinerBorder}`,
                      color: kulinerText,
                      background: "transparent",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                    }}
                  >
                    Our Story →
                  </button>
                </>
              )}
              {!isKulinerLumiere && !isFashionMode && (
                <>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md transition transform active:scale-95"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {isSmilecareV2
                      ? "Book Appointment"
                      : isKlinikGigi
                      ? "Buat Janji Sekarang"
                      : isAnabulV3
                      ? "Hubungi Hotline WA"
                      : isVetcareV2
                      ? "Book Consult Now"
                      : "Book Appointment"}
                  </button>

                  <button
                    type="button"
                    className="px-3.5 py-2 rounded-xl text-xs font-bold border border-black/15 bg-white/80 text-slate-800 shadow-xs"
                  >
                    {isSmilecareV2
                      ? "Our Services"
                      : isKlinikGigi
                      ? "Lihat Layanan"
                      : isAnabulV3
                      ? "Paket Rawat Inap"
                      : isVetcareV2
                      ? "Tour Fasilitas"
                      : "Our Services"}
                  </button>
                </>
              )}
            </div>

            {/* Fashion Mode: Editorial Social Icons & Scroll Meta */}
            {isFashionMode && (
              <div
                className={`pt-2 flex items-center gap-3 text-[9px] tracking-[0.18em] uppercase ${
                  layoutAlignment === "center" ? "justify-center" : ""
                }`}
                style={{ color: "rgba(26,25,24,0.65)" }}
              >
                <div className="flex items-center gap-2 font-bold">
                  <span className="hover:text-black cursor-pointer">IG</span>
                  <span>·</span>
                  <span className="hover:text-black cursor-pointer">PIN</span>
                  <span>·</span>
                  <span className="hover:text-black cursor-pointer">TT</span>
                </div>
                <span className="w-[1px] h-3 bg-black/25" />
                <span className="font-bold flex items-center gap-1 cursor-pointer hover:text-black">
                  SCROLL TO DISCOVER ↓
                </span>
              </div>
            )}

            {/* Extra Tag Pills for Vetcare */}
            {isVetcareV2 && (
              <div
                className={`flex flex-wrap gap-1.5 pt-2 ${
                  layoutAlignment === "center" ? "justify-center" : ""
                }`}
              >
                {["Loving", "Trusted", "Caring", "Comfort"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-bold px-2 py-0.5 rounded-md"
                    style={{
                      backgroundColor: secondaryTint,
                      color: secondaryColor,
                      border: `1px solid ${secondaryBorder}`,
                    }}
                  >
                    [{tag}]
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Visual Showcase Mockup Column */}
          <div
            className={`relative ${
              layoutAlignment === "left"
                ? "order-1 sm:order-1"
                : layoutAlignment === "right"
                ? "order-2 sm:order-2"
                : "order-2 max-w-md mx-auto w-full"
            }`}
          >
            {/* Visual Card Wrapper */}
            <div className={`relative rounded-2xl overflow-hidden shadow-lg border border-black/10 bg-slate-950 ${isFashionMode ? "aspect-3/4 sm:aspect-4/5 max-w-sm mx-auto" : "aspect-16/10"}`}>
              <img
                src={
                  isFashionMode
                    ? "/assets/mode-editorial-hero.jpg"
                    : isKulinerLumiere
                    ? "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
                    : isSmilecareV2
                    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn"
                    : isKlinikGigi
                    ? "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg"
                    : isVetcareV2
                    ? "/assets/template_v3_preview.png"
                    : isAnabulV3
                    ? "/assets/template_v2_preview.png"
                    : "/assets/template_v1_preview.png"
                }
                alt="Template Visual"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    isFashionMode
                      ? "/assets/themes_thumbs/tema-fashion-thumbs.jpg"
                      : "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                }}
              />

              {/* Circular Rotating Stamp Badge in Preview */}
              {isFashionMode && (
                <div className="absolute top-2 right-2 z-10 w-16 h-16 pointer-events-none select-none flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_24s_linear_infinite]" style={{ overflow: "visible" }}>
                    <path
                      id="previewCirclePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="transparent"
                    />
                    <text className="text-[9px] uppercase font-bold tracking-[0.24em]" fill="rgba(26,25,24,0.75)">
                      <textPath href="#previewCirclePath" startOffset="50%" textAnchor="middle">
                        TIMELESS STYLE • MODERN ESSENCE •
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute w-6 h-6 rounded-full bg-[#F6F4F0]/90 border border-black/15 flex items-center justify-center text-[5.5px] font-black tracking-widest text-[#1A1918]">
                    STYLE
                  </div>
                </div>
              )}
              {isSmilecareV2 && (
                <div className="absolute bottom-2.5 left-2.5 z-10 px-2.5 py-1 rounded-lg text-[9px] font-extrabold bg-white/95 text-slate-900 shadow-md flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>4.9 / 5 (1,000+ Ulasan)</span>
                </div>
              )}
              {isVetcareV2 && (
                <div className="absolute bottom-2.5 right-2.5 z-10 bg-black/80 backdrop-blur-md rounded-xl p-2 border border-white/20 flex items-center gap-2 max-w-[170px]">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Play className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-black text-white truncate">Superior Pet Care</div>
                    <div className="text-[8px] text-slate-300 truncate">Video Showcase</div>
                  </div>
                </div>
              )}

              {isAnabulV3 && (
                <div
                  className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-lg text-[9px] font-black text-white shadow-md flex items-center gap-1"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Phone className="w-3 h-3" />
                  <span>Respon Darurat &lt; 5 Menit</span>
                </div>
              )}

              {isPetcareV1 && (
                <div className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full text-[9px] font-bold bg-black/75 text-white backdrop-blur-md border border-white/20 flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>4.9 / 5 (1,200+ Ulasan)</span>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* 4. TEMPLATE-SPECIFIC MINI SECTION PREVIEW                    */}
        {/* ───────────────────────────────────────────────────────────── */}
        <div className="mt-5 pt-4 border-t border-black/10">
          {/* FASHION MODE: PRODUCT COLLECTION MINI GRID */}
          {isFashionMode && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Koleksi Pilihan (New Drops)
                </span>
                <span className="text-[10px] font-bold" style={{ color: primaryColor }}>
                  Lookbook Vol. 04 →
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  {
                    name: "Camel Wool Blazer",
                    category: "Tailored",
                    price: "Rp 1.299.000",
                    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
                  },
                  {
                    name: "Ivory Pleated Trousers",
                    category: "Pants",
                    price: "Rp 849.000",
                    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&q=80",
                  },
                  {
                    name: "Ribbed Silk-Cotton Knit",
                    category: "Knitwear",
                    price: "Rp 599.000",
                    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
                  },
                  {
                    name: "Structured Calfskin Tote",
                    category: "Leather",
                    price: "Rp 1.650.000",
                    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-none border border-black/10 overflow-hidden space-y-1.5"
                    style={{ backgroundColor: isDarkBg ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.8)" }}
                  >
                    <div className="w-full aspect-4/5 overflow-hidden bg-stone-100">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-[9px] font-bold truncate" style={{ color: isDarkBg ? "#F6F4F0" : "#1A1918" }}>
                      {item.name}
                    </div>
                    <div className="text-[8px] font-semibold" style={{ color: primaryColor }}>
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PETCARE V1: SERVICES & DOCTOR MINI ROW */}
          {isPetcareV1 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Layanan Unggulan (Services Grid)
                </span>
                <span className="text-[10px] font-bold" style={{ color: primaryColor }}>
                  Lihat Semua Layanan →
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { title: "Neurology", img: "/assets/service_neurology.png" },
                  { title: "Ophthalmology", img: "/assets/service_ophthalmology.png" },
                  { title: "Surgery", img: "/assets/service_surgery.png" },
                  { title: "Cardiology", img: "/assets/service_cardiology.png" },
                ].map((s) => (
                  <div
                    key={s.title}
                    className="p-2 rounded-xl border border-black/10 bg-white/70 flex items-center gap-2 shadow-2xs"
                  >
                    <img src={s.img} alt={s.title} className="w-6 h-6 object-contain" />
                    <span className="text-[10px] font-bold text-slate-800">{s.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VETCARE V2: STATS & DOCTORS */}
          {isVetcareV2 && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div
                  className="p-2 rounded-xl border"
                  style={{
                    backgroundColor: secondaryTint,
                    borderColor: secondaryBorder,
                  }}
                >
                  <div className="text-base font-black text-slate-900">92%</div>
                  <div className="text-[9px] text-slate-600 font-medium">Pet Owner Trust</div>
                </div>
                <div
                  className="p-2 rounded-xl border"
                  style={{
                    backgroundColor: secondaryTint,
                    borderColor: secondaryBorder,
                  }}
                >
                  <div className="text-base font-black" style={{ color: primaryColor }}>
                    4.9 / 5
                  </div>
                  <div className="text-[9px] text-slate-600 font-medium">Medical Rating</div>
                </div>
                <div
                  className="p-2 rounded-xl border"
                  style={{
                    backgroundColor: secondaryTint,
                    borderColor: secondaryBorder,
                  }}
                >
                  <div className="text-base font-black text-slate-900">24/7</div>
                  <div className="text-[9px] text-slate-600 font-medium">Doctor Support</div>
                </div>
              </div>
            </div>
          )}

          {/* ANABUL V3: CARE PILLARS */}
          {isAnabulV3 && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { label: "ICU & Rawat Inap Steril", desc: "Kamar rawat nyaman & ber-AC" },
                  { label: "Operasi & Sterilisasi", desc: "Dokter bedah spesialis hewan" },
                  { label: "Vaksin & P3K Anabul", desc: "Sertifikasi resmi vaksinasi" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-2.5 rounded-xl border border-black/10 bg-white/80 shadow-2xs space-y-0.5"
                  >
                    <div className="text-[10px] font-black text-slate-900 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3" style={{ color: primaryColor }} />
                      <span>{item.label}</span>
                    </div>
                    <div className="text-[9px] text-slate-500 pl-4.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* KULINER: SIGNATURE MENU MINI ROW */}
          {isKulinerLumiere && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-black uppercase tracking-wider"
                  style={{ color: primaryColor, letterSpacing: "0.2em" }}
                >
                  Signature Menu
                </span>
                <span
                  className="text-[10px] font-bold"
                  style={{ color: kulinerTextMuted }}
                >
                  Explore Menu →
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { name: "Lumière Latte", price: "Rp 38K" },
                  { name: "Beef Rigatoni", price: "Rp 95K" },
                  { name: "Butter Croissant", price: "Rp 35K" },
                  { name: "Basque Cheesecake", price: "Rp 45K" },
                ].map((m) => (
                  <div
                    key={m.name}
                    className="p-2 rounded-xl border flex items-center justify-between gap-1.5"
                    style={{
                      backgroundColor: kulinerCardBg,
                      borderColor: kulinerBorder,
                    }}
                  >
                    <span
                      className="text-[10px] font-bold truncate"
                      style={{ color: kulinerText }}
                    >
                      {m.name}
                    </span>
                    <span
                      className="text-[9px] font-bold shrink-0"
                      style={{ color: primaryColor }}
                    >
                      {m.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* KLINIK GIGI: DENTAL SERVICES & BENTO PREVIEW */}
          {isSmilecareV2 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { icon: "👨‍⚕️", label: "Experienced Dentists" },
                  { icon: "⚡", label: "Modern Diagnostics" },
                  { icon: "🛡️", label: "Safe Sterilization" },
                  { icon: "✨", label: "Veneers & Whitening" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-2 rounded-xl border border-black/10 bg-white/80 flex items-center gap-2 shadow-2xs"
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-[10px] font-bold text-slate-800">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isKlinikGigiV1 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { icon: "🦷", label: "Cabut & Tambal" },
                  { icon: "😁", label: "Behel / Ortho" },
                  { icon: "✨", label: "Scaling & Bleaching" },
                  { icon: "👶", label: "Gigi Anak Ramah" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-2 rounded-xl border border-black/10 bg-white/80 flex items-center gap-2 shadow-2xs"
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-[10px] font-bold text-slate-800">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
