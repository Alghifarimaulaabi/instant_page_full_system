"use client";

import React from "react";
import {
  Sparkles,
  Phone,
  Calendar,
  Shield,
  Heart,
  Clock,
  CheckCircle2,
  Play,
  Award,
  Stethoscope,
  ChevronRight,
  Star,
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
  const isKlinikGigi = businessType === "klinik-gigi";
  const isSmilecareV2 = isKlinikGigi && templateVersionId === "v2";
  const isKlinikGigiV1 = isKlinikGigi && !isSmilecareV2;
  const isVetcareV2 = businessType === "klinik-hewan" && templateVersionId === "v2";
  const isAnabulV3 = businessType === "klinik-hewan" && templateVersionId === "v3";
  const isPetcareV1 = !isKlinikGigi && !isVetcareV2 && !isAnabulV3;

  const displayTitle =
    siteTitle?.trim() ||
    (isSmilecareV2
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

  return (
    <div
      className="w-full rounded-2xl border border-black/15 shadow-md overflow-hidden transition-all duration-300 select-none text-[#111827]"
      style={{ backgroundColor: backgroundColor || "#FFFFFF" }}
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
          {isKlinikGigi ? (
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
        <div className="hidden md:flex items-center gap-4 text-[10px] font-bold text-slate-600">
          <span className="hover:text-black cursor-pointer">Home</span>
          <span className="hover:text-black cursor-pointer">
            {isKlinikGigi ? "Layanan Gigi" : "Services"}
          </span>
          <span className="hover:text-black cursor-pointer">
            {isKlinikGigi ? "Dokter Spesialis" : "Doctors"}
          </span>
          <span className="hover:text-black cursor-pointer">Reviews</span>
          <span className="hover:text-black cursor-pointer">Kontak</span>
        </div>

        {/* Action Button */}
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
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 3. HERO SECTION (DYNAMIC BY TEMPLATE & LAYOUT)                */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="p-4 sm:p-6">
        <div
          className={`grid gap-5 items-center ${
            layoutAlignment === "center"
              ? "grid-cols-1 text-center"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {/* Text Column (Left in Right-layout, Right in Left-layout, Centered in Center) */}
          <div
            className={`space-y-3 ${
              layoutAlignment === "left" ? "md:order-2" : "md:order-1"
            }`}
          >
            {/* Badge pill */}
            <div
              className={`flex items-center gap-1.5 ${
                layoutAlignment === "center" ? "justify-center" : ""
              }`}
            >
              <span
                className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full"
                style={{
                  backgroundColor: secondaryTint,
                  color: secondaryColor,
                  border: `1px solid ${secondaryBorder}`,
                }}
              >
                <Sparkles className="w-3 h-3" />
                {isSmilecareV2 && "★ Premium Dental Care & Aesthetics"}
                {isKlinikGigiV1 && "★ Klinik Gigi Terpercaya & Higienis"}
                {isVetcareV2 && "★ [ About Us ] Premium Pet Health & Surgery"}
                {isAnabulV3 && "★ Unit Gawat Darurat & Rawat Inap 24 Jam"}
                {isPetcareV1 && "★ Succesfully treating your friends since 2001"}
              </span>
            </div>

            {/* Main Headline */}
            <h3 className="text-lg sm:text-2xl md:text-3xl font-black leading-tight text-slate-900">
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
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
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
            </div>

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
              layoutAlignment === "left" ? "md:order-1" : "md:order-2"
            } ${layoutAlignment === "center" ? "max-w-md mx-auto w-full" : ""}`}
          >
            {/* Visual Card Wrapper */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-black/10 aspect-16/10 bg-slate-950">
              <img
                src={
                  isSmilecareV2
                    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn"
                    : isKlinikGigi
                    ? "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg"
                    : isVetcareV2
                    ? "/assets/hero_cat.jpg"
                    : isAnabulV3
                    ? "/assets/banner_golden.jpg"
                    : "/assets/home_cat.png"
                }
                alt="Template Visual"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                }}
              />

              {/* Inset Badge or Video Overlay */}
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
