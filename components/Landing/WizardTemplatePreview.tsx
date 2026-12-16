"use client";

import React from "react";
import {
  CheckCircle2,
  Star,
  Play,
  Phone,
  Video,
  Calendar,
  Clock,
  Radio,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ShieldCheck,
  UserCheck,
  MapPin,
  BookOpen,
  Download,
  ShoppingBag,
  FileText,
  Mic,
  Users,
} from "lucide-react";
import InstanPageMark from "@/components/public/InstanPageMark";

export interface WizardTemplatePreviewProps {
  businessType: string;
  templateVersionId: string;
  layoutAlignment: "left" | "center" | "right";
  siteTitle?: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  showBrandingMark?: boolean;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function parseHex(hex?: string): RGB | null {
  if (!hex) return null;
  const clean = hex.trim().replace("#", "");
  if (clean.length !== 3 && clean.length !== 6) return null;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((v) => Number.isNaN(v))) return null;
  return { r, g, b };
}

function getLuminance(hex?: string): number {
  const rgb = parseHex(hex);
  if (!rgb) return 1;
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
}

function isDarkColor(hex?: string): boolean {
  return getLuminance(hex) < 0.55;
}

function hexAlpha(hex: string, alpha: number): string {
  const rgb = parseHex(hex);
  if (!rgb) return `rgba(15, 23, 42, ${alpha})`;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function mixHex(hexA: string, hexB: string, weightA = 0.5): string {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a) return hexB;
  if (!b) return hexA;
  const w = Math.max(0, Math.min(1, weightA));
  const r = Math.round(a.r * w + b.r * (1 - w));
  const g = Math.round(a.g * w + b.g * (1 - w));
  const bl = Math.round(a.b * w + b.b * (1 - w));
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function contrastText(bgHex: string, light = "#FFFFFF", dark = "#0F172A"): string {
  return isDarkColor(bgHex) ? light : dark;
}

function resolveTemplateKey(businessType: string, templateVersionId: string): string {
  const biz = (businessType || "").toLowerCase();
  const ver = (templateVersionId || "").toLowerCase();

  if (biz === "webinar" || ver === "webinar-v1" || ver === "webitalk") return "webitalk";
  if (biz === "ebook" || ver === "ebook-v1" || ver === "readly") return "readly";
  if (biz === "fashion" || ver === "fashion-v1" || ver === "mode") return "mode";
  if (biz === "kuliner" || ver === "kuliner-v1" || ver === "lumiere") return "lumiere";
  if (biz === "klinik-gigi") {
    return ver === "v2" || ver === "smilecare" ? "smilecare" : "classic";
  }
  if (ver === "v2" || ver === "vetcare") return "vetcare";
  if (ver === "v3" || ver === "anabul") return "anabul";
  return "petcare";
}

function PawSvg({ className = "w-4 h-4", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="17" rx="5.5" ry="4.5" />
      <ellipse cx="5.2" cy="10.5" rx="2.1" ry="2.7" transform="rotate(-25 5.2 10.5)" />
      <ellipse cx="9.7" cy="6.3" rx="2.1" ry="2.8" transform="rotate(-8 9.7 6.3)" />
      <ellipse cx="14.3" cy="6.3" rx="2.1" ry="2.8" transform="rotate(8 14.3 6.3)" />
      <ellipse cx="18.8" cy="10.5" rx="2.1" ry="2.7" transform="rotate(25 18.8 10.5)" />
    </svg>
  );
}

interface InternalPreviewProps {
  layoutAlignment: "left" | "center" | "right";
  displayTitle: string;
  primaryColor: string;
  secondaryColor: string;
  effectiveBg: string;
}

/* ============================================================================
   1. PETCARE (klinik-hewan v1) & ANABUL (klinik-hewan v3)
   Real Hero: Light header + Big rounded primary-colored card with tilted paw
   watermark, two-tone headline, subtitle, terracotta/secondary pill CTA,
   bottom trust text, and cat PNG flush at bottom.
   ============================================================================ */
function PetcareAnabulPreview({
  isAnabul,
  layoutAlignment,
  displayTitle,
  primaryColor,
  secondaryColor,
  effectiveBg,
}: InternalPreviewProps & { isAnabul: boolean }) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#1F2937";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#64748B";
  const surfaceBg = darkBg ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.85)";
  const surfaceBorder = darkBg ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.10)";

  // In Petcare, hero card uses primaryColor (--color-sage) with white + dark two-tone title.
  // Only switch white copy to dark if primaryColor is very bright (lum > 0.78).
  const cardVeryLight = getLuminance(primaryColor) > 0.78;
  const cardLightText = cardVeryLight ? "#0F172A" : "#FFFFFF";
  const cardDarkAccent = cardVeryLight
    ? isDarkColor(secondaryColor)
      ? secondaryColor
      : "#111827"
    : getLuminance(primaryColor) < 0.25
    ? "#E2E8F0"
    : "#1E293B";

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  const brandWords = displayTitle.trim().split(/\s+/);
  const firstWord = brandWords[0] || (isAnabul ? "Anabul" : "PetCare");
  const restWords = brandWords.slice(1).join(" ");

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Anabul 24H Emergency Top Banner */}
      {isAnabul && (
        <div
          className="px-4 py-1.5 text-[10px] sm:text-[11px] font-extrabold flex items-center justify-between gap-2"
          style={{
            backgroundColor: secondaryColor,
            color: contrastText(secondaryColor),
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-current animate-ping shrink-0" />
            <span className="uppercase tracking-wider truncate">
              Unit Gawat Darurat Hewan &amp; Rawat Inap 24 Jam
            </span>
          </div>
          <span className="hidden sm:inline text-[9.5px] px-2 py-0.5 rounded-full bg-black/20 text-white shrink-0">
            Hotline: +62 812-3456-7890
          </span>
        </div>
      )}

      {/* HeaderNav */}
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <PawSvg className="w-5 h-5" style={{ color: primaryColor }} />
          <span className="text-xs sm:text-sm font-black tracking-tight" style={{ color: pageText }}>
            {firstWord}
            {restWords ? (
              <span style={{ color: primaryColor }}> {restWords}</span>
            ) : (
              !isAnabul && <span style={{ color: primaryColor }} />
            )}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[10px] font-semibold" style={{ color: pageMuted }}>
          <span>Home</span>
          <span>Services</span>
          <span>About Us</span>
          <span>Reviews</span>
          <span>Our Doctors</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline text-[10px] font-bold" style={{ color: pageMuted }}>
            +62 231 23 2324
          </span>
          <span
            className="px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold shadow-xs"
            style={{
              backgroundColor: secondaryColor,
              color: contrastText(secondaryColor),
            }}
          >
            {isAnabul ? "Hubungi WA 24J" : "Book Now"}
          </span>
        </div>
      </div>

      {/* HeroSplit Rounded Card */}
      <div className="px-4 sm:px-6 pb-4">
        <div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md px-5 sm:px-8 pt-6 sm:pt-8"
          style={{ backgroundColor: primaryColor }}
        >
          {/* Tilted Paw Watermark matching petcare-theme.css */}
          <div className="absolute -bottom-10 right-12 w-56 h-56 opacity-15 pointer-events-none -rotate-12 text-white">
            <PawSvg className="w-full h-full" />
          </div>

          <div
            className={`relative z-10 grid gap-4 items-end ${
              isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
            }`}
          >
            {/* Text Column */}
            <div
              className={`space-y-2.5 pb-6 sm:pb-8 ${
                isCenter
                  ? "order-1 flex flex-col items-center"
                  : isLeft
                  ? "sm:col-span-7 sm:order-2"
                  : "sm:col-span-7 sm:order-1"
              }`}
            >
              <h3 className="text-xl sm:text-3xl font-black leading-[1.08] tracking-tight">
                <span style={{ color: cardDarkAccent }}>
                  {isAnabul ? "Anabul 24H" : firstWord}
                </span>{" "}
                <span style={{ color: cardLightText }}>
                  {isAnabul ? "rawat inap & UGD terpadu" : "your animal devoted"}
                </span>
              </h3>

              <p
                className={`text-[11px] sm:text-xs leading-relaxed max-w-md ${
                  isCenter ? "mx-auto" : ""
                }`}
                style={{ color: cardVeryLight ? "rgba(15,23,42,0.78)" : "rgba(255,255,255,0.9)" }}
              >
                {isAnabul
                  ? "Dokter hewan jaga 24 jam dengan fasilitas ICU hewan, bedah modern, dan ruang rawat inap higienis."
                  : "From routine checkups to specialist care, we cover every need your pet may have under one roof."}
              </p>

              <div className={`pt-1 ${isCenter ? "flex justify-center" : ""}`}>
                <span
                  className="inline-flex items-center px-4 py-2 rounded-full text-[11px] font-bold shadow-md"
                  style={{
                    backgroundColor: secondaryColor,
                    color: contrastText(secondaryColor),
                  }}
                >
                  {isAnabul ? "Hubungi Hotline WA" : "Book Now"}
                </span>
              </div>

              <div
                className="pt-2 text-[10px] font-semibold"
                style={{ color: cardVeryLight ? "rgba(15,23,42,0.72)" : "rgba(255,255,255,0.88)" }}
              >
                {isAnabul
                  ? "Respon Darurat < 5 Menit • Dokter Jaga 24 Jam"
                  : "Succesfully treating your friends since 2001"}
              </div>
            </div>

            {/* Cat Image Flush at Bottom */}
            <div
              className={`flex items-end ${
                isCenter
                  ? "order-2 justify-center"
                  : isLeft
                  ? "sm:col-span-5 sm:order-1 justify-start"
                  : "sm:col-span-5 sm:order-2 justify-end"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/home_cat.png"
                alt={isAnabul ? "Anabul Pet" : "PetCare Cat"}
                className="w-40 sm:w-52 max-h-48 sm:max-h-56 object-contain object-bottom drop-shadow-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/template_v1_preview.png";
                }}
              />
            </div>
          </div>
        </div>

        {/* Mini Services / Care Pillars Strip */}
        <div className="mt-4 pt-3 border-t" style={{ borderColor: surfaceBorder }}>
          {isAnabul ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { label: "ICU & Rawat Inap Steril", desc: "Kamar rawat nyaman & ber-AC" },
                { label: "Operasi & Sterilisasi", desc: "Dokter bedah spesialis hewan" },
                { label: "Vaksin & P3K Anabul", desc: "Sertifikasi resmi vaksinasi" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-2 rounded-xl border space-y-0.5"
                  style={{ backgroundColor: surfaceBg, borderColor: surfaceBorder }}
                >
                  <div className="text-[10px] font-black flex items-center gap-1.5" style={{ color: pageText }}>
                    <CheckCircle2 className="w-3 h-3 shrink-0" style={{ color: primaryColor }} />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <div className="text-[9px] pl-4.5 truncate" style={{ color: pageMuted }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { title: "Neurology", img: "/assets/service_neurology.png" },
                { title: "Ophthalmology", img: "/assets/service_ophthalmology.png" },
                { title: "Surgery", img: "/assets/service_surgery.png" },
                { title: "Cardiology", img: "/assets/service_cardiology.png" },
              ].map((s) => (
                <div
                  key={s.title}
                  className="p-2 rounded-xl border flex items-center gap-2"
                  style={{ backgroundColor: surfaceBg, borderColor: surfaceBorder }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.title} className="w-5 h-5 object-contain shrink-0" />
                  <span className="text-[10px] font-bold truncate" style={{ color: pageText }}>
                    {s.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. VETCARE PRO (klinik-hewan v2)
   Real Hero: Full-bleed hero cat photo + dark warm overlay, overlaid glass-pill
   navbar, headline in primaryColor, frosted video glass card, Book Consult Now
   pill CTA, sideDescription, and bottom floating tag pills bar.
   ============================================================================ */
function VetcarePreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  secondaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#111827";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#64748B";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.9)";
  const cardBorder = darkBg ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.10)";

  const isCenter = layoutAlignment === "center";
  const isRight = layoutAlignment === "right";

  // Ensure hero title stays crisp against the dark photo overlay
  const heroTitleColor =
    getLuminance(primaryColor) < 0.3 ? mixHex(primaryColor, "#FFFFFF", 0.35) : primaryColor;

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Full-Bleed Hero Header */}
      <div className="relative overflow-hidden text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hero_cat.jpg"
          alt="VetCare Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(0,0,0,0.42) 0%, ${hexAlpha(
              secondaryColor,
              0.72
            )} 100%)`,
          }}
        />

        {/* Overlaid Glass Navbar */}
        <div className="relative z-10 px-4 sm:px-6 pt-3.5 pb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-white font-black text-xs sm:text-sm">
              <PawSvg className="w-4 h-4" style={{ color: heroTitleColor }} />
              <span>{displayTitle}</span>
            </div>
            <div className="hidden md:flex items-center gap-3 ml-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9.5px] font-semibold text-white/90">
              <span className="text-white font-bold">Home</span>
              <span>About Us</span>
              <span>Gallery</span>
              <span>Service</span>
            </div>
          </div>

          <span
            className="px-3 py-1.5 rounded-full text-[10px] font-bold shadow-xs"
            style={{
              backgroundColor: primaryColor,
              color: contrastText(primaryColor),
            }}
          >
            Contact Us
          </span>
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 px-4 sm:px-6 pt-5 pb-4 space-y-4">
          <div
            className={`grid gap-4 items-end ${
              isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
            }`}
          >
            {/* Primary Column (Headline + Video Card + CTA) */}
            <div
              className={`space-y-3 ${
                isCenter
                  ? "flex flex-col items-center"
                  : isRight
                  ? "sm:col-span-7 sm:order-2 sm:items-end sm:text-right flex flex-col"
                  : "sm:col-span-7 sm:order-1"
              }`}
            >
              {/* Slide dots */}
              <div className={`flex items-center gap-1.5 ${isCenter ? "justify-center" : isRight ? "justify-end" : ""}`}>
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
              </div>

              <h3
                className="text-lg sm:text-2xl font-black leading-tight max-w-md"
                style={{ color: heroTitleColor }}
              >
                Give your fur-friend the care they deserve
              </h3>

              {/* Frosted Video Glass Card */}
              <div
                className={`p-2 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center gap-2.5 max-w-xs text-left ${
                  isCenter ? "mx-auto" : ""
                }`}
              >
                <div className="relative w-16 h-12 rounded-xl overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/doctor_risa.jpg"
                    alt="Doctor Video"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 m-auto w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-xs">
                    <Play className="w-3 h-3 fill-current ml-0.5" style={{ color: primaryColor }} />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-[10.5px] font-extrabold text-white truncate">
                    Superior Pet Care
                  </div>
                  <div className="text-[9px] text-white/80 line-clamp-2 leading-tight">
                    Complete consult services with high standards in every detail.
                  </div>
                </div>
              </div>

              {/* Book Consult Now Pill */}
              <div>
                <span className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-full bg-white text-slate-900 text-[10.5px] font-extrabold shadow-md">
                  <span>Book Consult Now</span>
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: primaryColor,
                      color: contrastText(primaryColor),
                    }}
                  >
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </span>
              </div>
            </div>

            {/* Side Description Column */}
            <div
              className={`${
                isCenter
                  ? "max-w-md mx-auto"
                  : isRight
                  ? "sm:col-span-5 sm:order-1 text-left"
                  : "sm:col-span-5 sm:order-2 sm:text-right"
              }`}
            >
              <p className="text-[11px] text-white/85 leading-relaxed">
                We make consult a fun, loving, and stress-free experience both human &amp; animal.
              </p>
            </div>
          </div>

          {/* Bottom Highlight Bar (Tag Pills) */}
          <div className={`pt-1 flex ${isCenter ? "justify-center" : "justify-start"}`}>
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9.5px] font-bold text-white">
              {["Loving", "Trusted", "Caring", "Comfort"].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1">
                  <PawSvg className="w-2.5 h-2.5" style={{ color: heroTitleColor }} />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mini Stats Strip */}
      <div className="px-4 sm:px-6 py-3 grid grid-cols-3 gap-2 text-center">
        {[
          { val: "92%", label: "Pet Owner Trust" },
          { val: "4.9 / 5", label: "Medical Rating", accent: true },
          { val: "24/7", label: "Doctor Support" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-2 rounded-xl border"
            style={{ backgroundColor: cardBg, borderColor: cardBorder }}
          >
            <div
              className="text-sm font-black"
              style={{ color: stat.accent ? primaryColor : pageText }}
            >
              {stat.val}
            </div>
            <div className="text-[9px] font-medium" style={{ color: pageMuted }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   3. KLINIK GIGI PROMO (klinik-gigi v1 / classic)
   Real Hero: Clean split hero directly on backgroundColor: pill badge,
   two-tone H1, subtitle, single rounded-xl primary CTA, rounded image with glow.
   ============================================================================ */
function KlinikGigiClassicPreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#1F2937";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#6B7280";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.85)";
  const cardBorder = darkBg ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.10)";
  const primaryReadable =
    darkBg && getLuminance(primaryColor) < 0.35
      ? mixHex(primaryColor, "#FFFFFF", 0.35)
      : primaryColor;

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Subtle Top Bar */}
      <div
        className="px-4 sm:px-6 py-2.5 border-b flex items-center justify-between"
        style={{ borderColor: cardBorder }}
      >
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black" style={{ color: primaryReadable }}>
          <span>🦷</span>
          <span>{displayTitle}</span>
        </div>
        <span className="text-[10px] font-semibold" style={{ color: pageMuted }}>
          Senin – Sabtu: 08.00 – 20.00
        </span>
      </div>

      {/* Hero Split */}
      <div className="p-5 sm:p-7">
        <div
          className={`grid gap-6 items-center ${
            isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {/* Text Column */}
          <div
            className={`space-y-3 ${
              isCenter
                ? "order-1 flex flex-col items-center"
                : isLeft
                ? "order-2"
                : "order-1"
            }`}
          >
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] font-bold"
              style={{
                backgroundColor: hexAlpha(primaryColor, 0.16),
                color: primaryReadable,
              }}
            >
              Klinik Gigi Terpercaya
            </span>

            <h3 className="text-xl sm:text-3xl font-extrabold leading-[1.15]" style={{ color: pageText }}>
              Senyum Sehat,{" "}
              <span style={{ color: primaryReadable }}>Hidup Bahagia</span>
            </h3>

            <p
              className={`text-[11px] sm:text-xs leading-relaxed max-w-md ${
                isCenter ? "mx-auto" : ""
              }`}
              style={{ color: pageMuted }}
            >
              Kami memberikan perawatan gigi terbaik dengan teknologi modern dan dokter gigi berpengalaman yang peduli kesehatan Anda.
            </p>

            <div className="pt-1">
              <span
                className="inline-block px-4 py-2.5 rounded-xl text-xs font-bold shadow-md"
                style={{
                  backgroundColor: primaryColor,
                  color: contrastText(primaryColor),
                }}
              >
                Buat Janji Sekarang
              </span>
            </div>
          </div>

          {/* Image Column */}
          <div
            className={
              isCenter
                ? "order-2 max-w-xs mx-auto w-full"
                : isLeft
                ? "order-1"
                : "order-2"
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg"
              alt="Klinik Gigi Hero"
              className="w-full aspect-4/3 object-cover rounded-2xl"
              style={{
                boxShadow: `0 16px 40px ${hexAlpha(primaryColor, 0.24)}`,
              }}
            />
          </div>
        </div>

        {/* Mini Services Grid */}
        <div className="mt-5 pt-3 border-t grid grid-cols-2 sm:grid-cols-4 gap-2" style={{ borderColor: cardBorder }}>
          {[
            { icon: "🦷", label: "Cabut & Tambal" },
            { icon: "😁", label: "Behel / Ortho" },
            { icon: "✨", label: "Scaling & Bleaching" },
            { icon: "👶", label: "Gigi Anak Ramah" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-2 rounded-xl border flex items-center gap-2"
              style={{ backgroundColor: cardBg, borderColor: cardBorder }}
            >
              <span className="text-sm">{item.icon}</span>
              <span className="text-[10px] font-bold truncate" style={{ color: pageText }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. SMILECARE DENTAL PREMIUM (klinik-gigi v2)
   Real Hero: Top location/hotline micro-bar + Navbar + Clinical Prestige Hero
   (badges + live green chip, H1, 2x2 trust points, 2 pill CTAs, 3 metric stats,
   photo + Doctor On-Duty micro-card).
   ============================================================================ */
function SmilecarePreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#0F172A";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#475569";
  const cardBg = darkBg ? "#111827" : "#FFFFFF";
  const altBg = darkBg ? "rgba(255,255,255,0.05)" : "#F1F5F9";
  const borderCol = darkBg ? "rgba(255,255,255,0.14)" : "#E2E8F0";
  const primaryReadable =
    darkBg && getLuminance(primaryColor) < 0.35
      ? mixHex(primaryColor, "#FFFFFF", 0.35)
      : primaryColor;

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Top Micro-Bar */}
      <div
        className="px-4 sm:px-6 py-1.5 border-b flex items-center justify-between text-[9.5px]"
        style={{ backgroundColor: altBg, borderColor: borderCol, color: pageMuted }}
      >
        <span className="flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 shrink-0" style={{ color: primaryReadable }} />
          <span className="truncate">Kebayoran Baru, Jakarta Selatan • Buka 08:00 - 20:00</span>
        </span>
        <span className="hidden sm:flex items-center gap-1 font-bold shrink-0" style={{ color: primaryReadable }}>
          <Phone className="w-3 h-3" />
          Hotline: 0812-3456-7890
        </span>
      </div>

      {/* SmileCare Navbar */}
      <div
        className="px-4 sm:px-6 py-2.5 border-b flex items-center justify-between gap-2"
        style={{ backgroundColor: cardBg, borderColor: borderCol }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black"
            style={{
              backgroundColor: hexAlpha(primaryColor, 0.14),
              color: primaryReadable,
            }}
          >
            🦷
          </div>
          <div className="leading-none">
            <div className="text-xs font-black" style={{ color: pageText }}>
              {displayTitle}
            </div>
            <div className="text-[8.5px] font-semibold" style={{ color: pageMuted }}>
              Dental &amp; Implant Center
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[10px] font-semibold" style={{ color: pageMuted }}>
          <span>Beranda</span>
          <span>Keunggulan</span>
          <span>Layanan</span>
          <span>Dokter</span>
          <span>FAQ</span>
        </div>

        <span
          className="px-3 py-1.5 rounded-full text-[10px] font-bold shadow-xs"
          style={{ backgroundColor: primaryColor, color: contrastText(primaryColor) }}
        >
          Reservasi Jadwal
        </span>
      </div>

      {/* Hero Section */}
      <div className="p-4 sm:p-6">
        <div
          className={`grid gap-5 items-center ${
            isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
          }`}
        >
          {/* Text & Metrics Column */}
          <div
            className={`space-y-3 ${
              isCenter
                ? "order-1 flex flex-col items-center"
                : isLeft
                ? "sm:col-span-7 sm:order-2"
                : "sm:col-span-7 sm:order-1"
            }`}
          >
            {/* Badges */}
            <div className={`flex flex-wrap items-center gap-1.5 ${isCenter ? "justify-center" : ""}`}>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-bold"
                style={{
                  backgroundColor: hexAlpha(primaryColor, 0.12),
                  color: primaryReadable,
                  border: `1px solid ${hexAlpha(primaryColor, 0.25)}`,
                }}
              >
                <ShieldCheck className="w-3 h-3" />
                Klinik Gigi Spesialis &amp; Estetik
              </span>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold"
                style={{
                  backgroundColor: darkBg ? "rgba(16,185,129,0.16)" : "#ECFDF5",
                  color: darkBg ? "#6EE7B7" : "#047857",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Slot Hari Ini Tersedia
              </span>
            </div>

            <h3 className="text-lg sm:text-2xl font-black leading-[1.15]" style={{ color: pageText }}>
              Perawatan Gigi Modern &amp; Nyaman{" "}
              <span className="block" style={{ color: primaryReadable }}>
                Untuk Senyum Sehat &amp; Percaya Diri
              </span>
            </h3>

            <p className={`text-[10.5px] leading-relaxed max-w-lg ${isCenter ? "mx-auto" : ""}`} style={{ color: pageMuted }}>
              Didukung teknologi 3D digital scanner, sterilisasi 4-tahap standar rumah sakit, dan tim dokter spesialis berpengalaman.
            </p>

            {/* 2x2 Trust Points */}
            <div
              className={`grid grid-cols-2 gap-1.5 text-[9.5px] font-semibold text-left ${
                isCenter ? "max-w-sm mx-auto" : ""
              }`}
              style={{ color: pageText }}
            >
              {[
                "Rontgen Digital 3D",
                "Transparansi Biaya",
                "Asuransi & Cicilan 0%",
                "Ruang Privat & Tenang",
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 shrink-0" style={{ color: primaryReadable }} />
                  <span className="truncate">{pt}</span>
                </div>
              ))}
            </div>

            {/* 2 Pill CTAs */}
            <div className={`flex flex-wrap items-center gap-2 pt-0.5 ${isCenter ? "justify-center" : ""}`}>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10.5px] font-bold shadow-sm"
                style={{ backgroundColor: primaryColor, color: contrastText(primaryColor) }}
              >
                <Calendar className="w-3 h-3" />
                Jadwalkan Konsultasi
              </span>
              <span
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10.5px] font-bold border"
                style={{
                  backgroundColor: cardBg,
                  borderColor: hexAlpha(primaryColor, 0.35),
                  color: primaryReadable,
                }}
              >
                Lihat Layanan →
              </span>
            </div>

            {/* 3 Quantitative Metric Stats */}
            <div
              className="pt-2.5 border-t grid grid-cols-3 gap-2 w-full text-left"
              style={{ borderColor: borderCol }}
            >
              {[
                { num: "12.000+", label: "Pasien Puas" },
                { num: "100%", label: "Autoclave Kelas B" },
                { num: "6 Spesialis", label: "Tim Dokter" },
              ].map((st, idx) => (
                <div
                  key={st.label}
                  className={idx > 0 ? "border-l pl-2" : ""}
                  style={{ borderColor: borderCol }}
                >
                  <div className="text-xs sm:text-sm font-black" style={{ color: primaryReadable }}>
                    {st.num}
                  </div>
                  <div className="text-[8.5px] font-medium truncate" style={{ color: pageMuted }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Imagery + Doctor On-Duty Micro-Card */}
          <div
            className={`relative pb-3 ${
              isCenter
                ? "order-2 max-w-sm mx-auto w-full"
                : isLeft
                ? "sm:col-span-5 sm:order-1"
                : "sm:col-span-5 sm:order-2"
            }`}
          >
            <div
              className="relative rounded-2xl overflow-hidden shadow-md border-4 aspect-4/3"
              style={{ borderColor: cardBg, backgroundColor: altBg }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn"
                alt="SmileCare Clinic"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Doctor On-Duty Floating Micro-Card */}
            <div
              className="absolute bottom-0 left-2 p-2 rounded-xl shadow-lg border flex items-center gap-2 max-w-[215px]"
              style={{ backgroundColor: cardBg, borderColor: borderCol }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: hexAlpha(primaryColor, 0.14), color: primaryReadable }}
              >
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-left">
                <div className="text-[9.5px] font-extrabold truncate" style={{ color: pageText }}>
                  drg. Amanda Putri, Sp.Ort
                </div>
                <div className="text-[8.5px] font-semibold text-emerald-600 flex items-center gap-1 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">Dokter Praktik Hari Ini</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. LUMIERE CAFE & RESTO (kuliner kuliner-v1)
   Real Hero: Full-bleed interior photo + cinematic gradient overlay,
   transparent navbar, serif display title, gold pill CTA + underlined link,
   scroll mouse indicator. Supports left / center / right text alignment.
   ============================================================================ */
function LumierePreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const heroText = darkBg ? "#F2EBDD" : "#111827";
  const heroMuted = darkBg ? "rgba(242,235,221,0.78)" : "#334155";
  const borderCol = darkBg ? "rgba(242,235,221,0.18)" : "rgba(15,23,42,0.14)";
  const cardBg = darkBg ? "rgba(242,235,221,0.06)" : "rgba(0,0,0,0.04)";
  const primaryReadable =
    !darkBg && getLuminance(primaryColor) > 0.72
      ? mixHex(primaryColor, "#0F172A", 0.6)
      : primaryColor;

  const isCenter = layoutAlignment === "center";
  const isRight = layoutAlignment === "right";

  return (
    <div style={{ backgroundColor: effectiveBg, color: heroText }}>
      {/* Full-Bleed Immersive Hero */}
      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
          alt="Lumière Interior"
          className="absolute inset-0 w-full h-full object-cover object-center"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/assets/themes_thumbs/tema-cafe-thumbs.jpg";
          }}
        />
        {/* Cinematic Overlay tinted by effectiveBg */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${hexAlpha(effectiveBg, 0.76)} 0%, ${hexAlpha(
              effectiveBg,
              0.52
            )} 45%, ${hexAlpha(effectiveBg, 0.94)} 100%)`,
          }}
        />

        {/* Transparent Navbar */}
        <div className="relative z-10 px-4 sm:px-6 py-3 flex items-center justify-between gap-2 border-b" style={{ borderColor: borderCol }}>
          <div className="leading-none">
            <div
              className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase"
              style={{ color: heroText, fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {displayTitle}
            </div>
            <div className="text-[7.5px] tracking-[0.26em] uppercase mt-0.5" style={{ color: heroMuted }}>
              CAFÉ &amp; RESTO
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 text-[9.5px] font-medium tracking-[0.16em] uppercase" style={{ color: heroMuted }}>
            <span>Home</span>
            <span>Menu</span>
            <span>About</span>
            <span>Gallery</span>
            <span>Reservation</span>
          </div>

          <span
            className="px-3 py-1 rounded-full text-[9px] font-bold tracking-[0.14em] uppercase"
            style={{
              border: `1px solid ${primaryReadable}`,
              color: darkBg ? "#FFFFFF" : primaryReadable,
              backgroundColor: hexAlpha(primaryColor, 0.14),
            }}
          >
            Reserve a Table
          </span>
        </div>

        {/* Overlaid Hero Content */}
        <div
          className={`relative z-10 px-5 sm:px-8 py-9 sm:py-12 flex flex-col ${
            isCenter
              ? "items-center text-center"
              : isRight
              ? "items-end text-right"
              : "items-start text-left"
          }`}
        >
          <p
            className="text-[9.5px] sm:text-[10px] font-bold tracking-[0.32em] uppercase mb-2"
            style={{ color: primaryReadable }}
          >
            GOOD FOOD, GOOD MOOD
          </p>

          <h3
            className="text-2xl sm:text-4xl font-medium leading-[1.12] mb-2.5 max-w-md"
            style={{
              color: heroText,
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            Coffee, Cuisine
            <br />
            <span style={{ color: primaryReadable }}>&amp; Cozy Vibes</span>
          </h3>

          <p
            className="text-[11px] sm:text-xs leading-relaxed max-w-sm mb-5"
            style={{ color: heroMuted }}
          >
            Nikmati perpaduan rasa, tekstur, dan pilihan hidangan inovatif, dalam suasana yang hangat dan bersahabat.
          </p>

          <div
            className={`flex flex-wrap items-center gap-4 ${
              isCenter ? "justify-center" : isRight ? "justify-end" : "justify-start"
            }`}
          >
            <span
              className="px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase shadow-md"
              style={{
                backgroundColor: primaryColor,
                color: contrastText(primaryColor),
              }}
            >
              Explore Menu
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase pb-1 border-b"
              style={{ color: heroText, borderColor: borderCol }}
            >
              Our Story <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          {/* Scroll Mouse Hint */}
          <div className="mt-6 w-full flex flex-col items-center gap-1 opacity-70">
            <div className="w-3.5 h-5 rounded-full border flex justify-center pt-1" style={{ borderColor: heroText }}>
              <span className="w-0.5 h-1 rounded-full bg-current" />
            </div>
            <span className="text-[7.5px] tracking-[0.26em] uppercase">SCROLL DOWN</span>
          </div>
        </div>
      </div>

      {/* Signature Menu Mini Strip */}
      <div className="px-4 sm:px-6 py-3.5 border-t" style={{ borderColor: borderCol }}>
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[9.5px] font-black uppercase tracking-[0.2em]"
            style={{ color: primaryReadable }}
          >
            Signature Menu
          </span>
          <span className="text-[9.5px] font-semibold" style={{ color: heroMuted }}>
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
              style={{ backgroundColor: cardBg, borderColor: borderCol }}
            >
              <span className="text-[10px] font-bold truncate" style={{ color: heroText }}>
                {m.name}
              </span>
              <span className="text-[9px] font-bold shrink-0" style={{ color: primaryReadable }}>
                {m.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. MODE. ATELIER (fashion fashion-v1)
   Real Hero: Editorial serif typography, horizontal hairline eyebrow,
   italic primary accent, sharp secondary CTA + underlined link, social & scroll
   meta, and 3/4 portrait image with circular rotating stamp badge.
   ============================================================================ */
function ModePreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  secondaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F6F4F0" : "#1A1918";
  const pageMuted = darkBg ? "rgba(246,244,240,0.68)" : "rgba(26,25,24,0.62)";
  const borderCol = darkBg ? "rgba(246,244,240,0.16)" : "rgba(26,25,24,0.14)";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.85)";
  const primaryReadable =
    darkBg && getLuminance(primaryColor) < 0.35
      ? mixHex(primaryColor, "#FFFFFF", 0.35)
      : primaryColor;

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Editorial Navbar */}
      <div
        className="px-4 sm:px-6 py-3 border-b flex items-center justify-between gap-2"
        style={{ borderColor: borderCol }}
      >
        <span
          className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase"
          style={{ color: pageText, fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {displayTitle}
        </span>

        <div
          className="hidden md:flex items-center gap-5 text-[9.5px] font-bold tracking-[0.14em] uppercase"
          style={{ color: pageMuted }}
        >
          <span className="pb-0.5 border-b-[1.5px]" style={{ color: pageText, borderColor: pageText }}>
            HOME
          </span>
          <span>COLLECTION</span>
          <span>SHOP</span>
          <span>ABOUT</span>
          <span>JOURNAL</span>
        </div>

        <div className="flex items-center gap-2.5" style={{ color: pageText }}>
          <svg className="w-3.5 h-3.5 stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <div className="relative">
            <svg className="w-3.5 h-3.5 stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span
              className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full text-[7px] font-bold flex items-center justify-center"
              style={{ backgroundColor: pageText, color: effectiveBg }}
            >
              2
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Hero */}
      <div className="p-4 sm:p-6">
        <div
          className={`grid gap-5 items-center ${
            isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
          }`}
        >
          {/* Text Column */}
          <div
            className={`space-y-3.5 ${
              isCenter
                ? "order-1 flex flex-col items-center"
                : isLeft
                ? "sm:col-span-6 sm:order-2"
                : "sm:col-span-6 sm:order-1"
            }`}
          >
            <div className={`flex items-center gap-2.5 ${isCenter ? "justify-center" : ""}`}>
              <span className="text-[9.5px] font-bold tracking-[0.24em] uppercase" style={{ color: pageText }}>
                NEW COLLECTION
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: borderCol }} />
            </div>

            <h3
              className="text-2xl sm:text-4xl font-normal leading-[1.08] tracking-[-0.01em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", color: pageText }}
            >
              <span className="block">Elevate Your</span>
              <span className="block italic" style={{ color: primaryReadable }}>
                Every Moment
              </span>
            </h3>

            <p className={`text-[11px] sm:text-xs leading-relaxed max-w-sm ${isCenter ? "mx-auto" : ""}`} style={{ color: pageMuted }}>
              Timeless style crafted for confidence, designed for every you.
            </p>

            <div className={`flex flex-wrap items-center gap-4 pt-1 ${isCenter ? "justify-center" : ""}`}>
              <span
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold tracking-[0.14em] uppercase shadow-md"
                style={{
                  backgroundColor: secondaryColor,
                  color: contrastText(secondaryColor),
                }}
              >
                SHOP NOW <ArrowUpRight className="w-3 h-3" />
              </span>
              <span
                className="text-[10px] font-bold tracking-[0.14em] uppercase pb-0.5 border-b"
                style={{ color: primaryReadable, borderColor: primaryReadable }}
              >
                EXPLORE COLLECTION
              </span>
            </div>

            <div
              className={`pt-2 flex items-center gap-3 text-[8.5px] tracking-[0.18em] uppercase ${
                isCenter ? "justify-center" : ""
              }`}
              style={{ color: pageMuted }}
            >
              <span className="font-bold">IG · PIN · TT</span>
              <span className="w-[1px] h-3" style={{ backgroundColor: borderCol }} />
              <span className="inline-flex items-center gap-1 font-bold">
                SCROLL TO DISCOVER <ArrowDown className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>

          {/* Portrait Visual Column + Rotating Stamp */}
          <div
            className={`relative ${
              isCenter
                ? "order-2 max-w-[240px] mx-auto w-full"
                : isLeft
                ? "sm:col-span-6 sm:order-1"
                : "sm:col-span-6 sm:order-2"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-4/5 max-w-[260px] mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mode-editorial-hero.jpg"
                alt="MODE. Editorial Fashion"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Circular Rotating Stamp Badge */}
            <div className="absolute -top-2 right-1 sm:right-4 z-10 w-14 h-14 pointer-events-none flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_24s_linear_infinite]" style={{ overflow: "visible" }}>
                <path
                  id="previewModeCirclePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="transparent"
                />
                <text className="text-[9px] uppercase font-bold tracking-[0.24em]" fill={pageMuted}>
                  <textPath href="#previewModeCirclePath" startOffset="50%" textAnchor="middle">
                    TIMELESS STYLE • MODERN ESSENCE •
                  </textPath>
                </text>
              </svg>
              <div
                className="absolute w-6 h-6 rounded-full border flex items-center justify-center text-[5.5px] font-black tracking-widest"
                style={{
                  backgroundColor: hexAlpha(effectiveBg, 0.92),
                  borderColor: borderCol,
                  color: pageText,
                }}
              >
                STYLE
              </div>
            </div>
          </div>
        </div>

        {/* New Drops Product Mini Grid */}
        <div className="mt-5 pt-3 border-t space-y-2.5" style={{ borderColor: borderCol }}>
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-black uppercase tracking-wider" style={{ color: pageMuted }}>
              Koleksi Pilihan (New Drops)
            </span>
            <span className="text-[9.5px] font-bold" style={{ color: primaryReadable }}>
              Lookbook Vol. 04 →
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { name: "Camel Wool Blazer", price: "Rp 1.299.000", img: "/assets/mode-product-blazer.jpg" },
              { name: "Ivory Pleated Trousers", price: "Rp 849.000", img: "/assets/mode-product-trousers.jpg" },
              { name: "Ribbed Silk Knit", price: "Rp 599.000", img: "/assets/mode-product-knit.jpg" },
              { name: "Calfskin Tote", price: "Rp 1.650.000", img: "/assets/mode-product-bag.jpg" },
            ].map((item) => (
              <div
                key={item.name}
                className="p-1.5 border space-y-1"
                style={{ backgroundColor: cardBg, borderColor: borderCol }}
              >
                <div className="w-full aspect-4/5 overflow-hidden bg-stone-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-[9px] font-bold truncate" style={{ color: pageText }}>
                  {item.name}
                </div>
                <div className="text-[8px] font-semibold" style={{ color: primaryReadable }}>
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   7. READLY EBOOK & DIGITAL PROMO (ebook ebook-v1)
   Real Hero: Readly_Navbar + Readly_Hero (ambient radial glow, pill badge,
   gradient highlight headline, 3 inline benefit highlights, 2 CTAs, avatar
   social proof, 3D tilted book mockup + pedestal + 120+ Halaman floating card).
   ============================================================================ */
function ReadlyPreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  secondaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#0F172A";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#64748B";
  const borderCol = darkBg ? "rgba(255,255,255,0.14)" : "#E2E8F0";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "#FFFFFF";
  const primaryReadable =
    darkBg && getLuminance(primaryColor) < 0.35
      ? mixHex(primaryColor, "#FFFFFF", 0.35)
      : primaryColor;

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Ambient Radial Glow */}
      <div
        className="absolute -top-16 -right-16 w-72 h-72 rounded-full pointer-events-none blur-2xl opacity-50"
        style={{
          background: `radial-gradient(circle, ${hexAlpha(primaryColor, 0.32)} 0%, transparent 70%)`,
        }}
      />

      {/* Readly Navbar */}
      <div
        className="relative z-10 px-4 sm:px-6 py-3 border-b flex items-center justify-between gap-2"
        style={{ borderColor: borderCol }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: hexAlpha(primaryColor, 0.14),
              color: primaryReadable,
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
          </div>
          <div className="leading-none">
            <div className="text-xs font-extrabold" style={{ color: pageText }}>
              {displayTitle}
            </div>
            <div
              className="text-[7.5px] font-bold tracking-[0.2em] uppercase"
              style={{ color: primaryReadable }}
            >
              EBOOKS
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[10px] font-medium" style={{ color: pageMuted }}>
          <span>Beranda</span>
          <span>Tentang</span>
          <span>Daftar Isi</span>
          <span>Preview</span>
          <span>Penulis</span>
          <span>Harga</span>
        </div>

        <span
          className="px-3 py-1.5 rounded-full text-[10px] font-bold shadow-xs"
          style={{ backgroundColor: primaryColor, color: contrastText(primaryColor) }}
        >
          Dapatkan Ebook
        </span>
      </div>

      {/* Hero Split */}
      <div className="relative z-10 p-4 sm:p-6">
        <div
          className={`grid gap-6 items-center ${
            isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
          }`}
        >
          {/* Content Column */}
          <div
            className={`space-y-3 ${
              isCenter
                ? "order-1 flex flex-col items-center"
                : isLeft
                ? "sm:col-span-7 sm:order-2"
                : "sm:col-span-7 sm:order-1"
            }`}
          >
            {/* Pill Badge */}
            <div>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold"
                style={{
                  backgroundColor: hexAlpha(primaryColor, 0.12),
                  color: primaryReadable,
                  border: `1px solid ${hexAlpha(primaryColor, 0.24)}`,
                }}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: primaryColor, color: contrastText(primaryColor) }}
                >
                  <Star className="w-2 h-2 fill-current" />
                </span>
                Ebook Berkualitas untuk Hidup Lebih Baik
              </span>
            </div>

            <h3 className="text-xl sm:text-3xl font-extrabold leading-[1.12]" style={{ color: pageText }}>
              Pengetahuan Baru,
              <br />
              Hidup{" "}
              <span
                style={{
                  color: primaryReadable,
                }}
              >
                Lebih Bermakna
              </span>
            </h3>

            <p className={`text-[11px] leading-relaxed max-w-md ${isCenter ? "mx-auto" : ""}`} style={{ color: pageMuted }}>
              Temukan insight berharga, tingkatkan skill, dan wujudkan versi terbaik dirimu dengan koleksi ebook pilihan kami.
            </p>

            {/* 3 Inline Hero Benefits */}
            <div className="grid grid-cols-3 gap-2 w-full max-w-md pt-0.5 text-left">
              {[
                { icon: BookOpen, title: "Koleksi Lengkap", desc: "Topik berkualitas" },
                { icon: Download, title: "Akses Instan", desc: "Baca kapan saja" },
                { icon: ShieldCheck, title: "Terpercaya", desc: "Ditulis praktisi" },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="flex items-start gap-1.5">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: hexAlpha(primaryColor, 0.12),
                        color: primaryReadable,
                      }}
                    >
                      <Icon className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[9.5px] font-bold truncate" style={{ color: pageText }}>
                        {b.title}
                      </div>
                      <div className="text-[8px] truncate" style={{ color: pageMuted }}>
                        {b.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 2 CTAs */}
            <div className={`flex flex-wrap items-center gap-2.5 pt-1 ${isCenter ? "justify-center" : ""}`}>
              <span
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10.5px] font-bold shadow-md"
                style={{ backgroundColor: primaryColor, color: contrastText(primaryColor) }}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Dapatkan Sekarang
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10.5px] font-bold border"
                style={{ backgroundColor: cardBg, borderColor: borderCol, color: pageText }}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: hexAlpha(primaryColor, 0.14), color: primaryReadable }}
                >
                  <Play className="w-2 h-2 fill-current ml-0.5" />
                </span>
                Lihat Preview
              </span>
            </div>

            {/* Social Proof Row */}
            <div className={`flex items-center gap-2.5 pt-1 ${isCenter ? "justify-center" : ""}`}>
              <div className="flex -space-x-1.5">
                {[
                  "photo-1534528741775-53994a69daeb",
                  "photo-1507003211169-0a1dd7228f2d",
                  "photo-1517841905240-472988babdf9",
                ].map((id, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    className="w-5 h-5 rounded-full ring-1 ring-white object-cover"
                    src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=60&h=60&q=70`}
                    alt=""
                  />
                ))}
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <span className="text-[9.5px] font-medium" style={{ color: pageMuted }}>
                <strong style={{ color: pageText }}>4.9/5</strong> dari 2.500+ pembaca
              </span>
            </div>
          </div>

          {/* 3D Book Mockup & Pedestal Column */}
          <div
            className={`relative flex items-center justify-center py-4 ${
              isCenter
                ? "order-2 max-w-xs mx-auto w-full"
                : isLeft
                ? "sm:col-span-5 sm:order-1"
                : "sm:col-span-5 sm:order-2"
            }`}
          >
            {/* Visual Glow Circle */}
            <div
              className="absolute w-52 h-52 rounded-full pointer-events-none opacity-65"
              style={{
                background: `radial-gradient(circle, ${hexAlpha(primaryColor, 0.25)} 0%, transparent 70%)`,
              }}
            />

            {/* 3D Book Container */}
            <div className="relative z-10 w-[150px] sm:w-[170px] aspect-[1/1.42] rounded-xl shadow-2xl overflow-hidden flex flex-col justify-between text-white border-l border-white/20 transform -rotate-3">
              <div className="absolute inset-0 z-0 overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${mixHex(primaryColor, "#0f172a", 0.35)} 0%, #1e293b 45%, #334155 75%, #475569 100%)`,
                  }}
                />
                <div
                  className="absolute bottom-14 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(254, 215, 170, 0.95) 0%, rgba(251, 146, 60, 0.45) 40%, transparent 70%)",
                  }}
                />
                <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute bottom-0 inset-x-0 w-full h-24">
                  <path d="M0,200 L0,120 Q60,70 140,110 T300,90 L300,200 Z" fill="#1e293b" opacity="0.85" />
                  <path d="M0,200 L0,140 Q80,100 170,140 T300,120 L300,200 Z" fill="#0f172a" />
                  <path d="M150,110 Q145,150 160,170 T130,200" stroke="#fed7aa" strokeWidth="3" fill="none" opacity="0.6" />
                </svg>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.03) 12%, transparent 60%, rgba(0,0,0,0.3) 100%)",
                  }}
                />
              </div>

              <div className="relative z-10 text-center pt-3 px-2">
                <span className="text-[7.5px] font-black tracking-[0.22em] text-white/80 uppercase">
                  EBOOK
                </span>
              </div>

              <div className="relative z-10 text-center px-2 py-2">
                <div className="text-sm font-extrabold text-white/95 leading-tight">Mindset</div>
                <div className="text-base font-black text-white leading-none mt-0.5">Produktif</div>
                <div
                  className="w-6 h-0.5 mx-auto my-1.5"
                  style={{ backgroundColor: hexAlpha(secondaryColor, 0.85) }}
                />
                <p className="text-[7.5px] text-slate-200/90 leading-tight">
                  Panduan Fokus &amp; Hasil
                </p>
              </div>

              <div className="relative z-10 text-center pb-2.5 px-2">
                <span className="text-[7px] font-bold tracking-wider text-slate-300 uppercase">
                  Readly Books
                </span>
              </div>
            </div>

            {/* Pedestal shadow */}
            <div
              className="absolute bottom-1 left-1/2 -translate-x-1/2 w-36 h-4 rounded-full blur-xs"
              style={{ backgroundColor: hexAlpha(primaryColor, 0.25) }}
            />

            {/* Floating Info Card */}
            <div
              className="absolute bottom-1 right-1 sm:right-2 z-20 px-2.5 py-1.5 rounded-xl shadow-lg border flex items-center gap-2"
              style={{ backgroundColor: cardBg, borderColor: borderCol }}
            >
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: hexAlpha(primaryColor, 0.14), color: primaryReadable }}
              >
                <FileText className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <div className="text-[9.5px] font-black leading-none" style={{ color: pageText }}>
                  120+ Halaman
                </div>
                <div className="text-[7.5px] mt-0.5" style={{ color: pageMuted }}>
                  Insight Praktis
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   8. WEBITALK LIVE WEBINAR (webinar webinar-v1)
   Real Hero: Full-bleed primary-to-secondary gradient + curved SVG wave bottom,
   transparent navbar with white CTA, LIVE WEBINAR badge, white H1 + accent
   highlight, 3 glass event chips, white primary CTA + frosted secondary CTA,
   5-avatar social proof, 3-speaker overlapping composition + 3 floating cards.
   ============================================================================ */
function WebitalkPreview({
  layoutAlignment,
  displayTitle,
  primaryColor,
  secondaryColor,
  effectiveBg,
}: InternalPreviewProps) {
  const darkBg = isDarkColor(effectiveBg);
  const pageText = darkBg ? "#F8FAFC" : "#0A1128";
  const pageMuted = darkBg ? "rgba(248,250,252,0.72)" : "#475569";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "#F8FAFC";
  const borderCol = darkBg ? "rgba(255,255,255,0.14)" : "#E2E8F0";

  const isCenter = layoutAlignment === "center";
  const isLeft = layoutAlignment === "left";

  const gradStart = mixHex(primaryColor, "#020617", 0.65);
  const gradMid = primaryColor;
  const gradEnd = mixHex(primaryColor, secondaryColor, 0.45);
  const heroHighlight =
    getLuminance(secondaryColor) > 0.45 ? secondaryColor : "#67E8F9";

  return (
    <div style={{ backgroundColor: effectiveBg, color: pageText }}>
      {/* Gradient Hero Wrapper */}
      <div
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(145deg, ${gradStart} 0%, ${gradMid} 48%, ${gradEnd} 100%)`,
        }}
      >
        {/* Transparent Navbar */}
        <div className="relative z-10 px-4 sm:px-6 py-3 flex items-center justify-between gap-2 border-b border-white/15">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-xl text-white flex items-center justify-center shadow-xs border border-white/30"
              style={{
                background: `linear-gradient(135deg, ${primaryColor} 0%, ${heroHighlight} 100%)`,
              }}
            >
              <Video className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs sm:text-sm font-black tracking-tight text-white">
              {displayTitle}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-[10px] font-medium text-white/85">
            <span className="text-white font-bold">Beranda</span>
            <span>Materi</span>
            <span>Pembicara</span>
            <span>Agenda</span>
            <span>FAQ</span>
          </div>

          <span
            className="px-3 py-1.5 rounded-full text-[10px] font-extrabold bg-white shadow-xs"
            style={{ color: getLuminance(primaryColor) > 0.72 ? "#0F172A" : primaryColor }}
          >
            Daftar Sekarang
          </span>
        </div>

        {/* Hero Split */}
        <div className="relative z-10 px-4 sm:px-6 pt-5 pb-12">
          <div
            className={`grid gap-6 items-center ${
              isCenter ? "grid-cols-1 text-center" : "grid-cols-1 sm:grid-cols-12"
            }`}
          >
            {/* Content Column */}
            <div
              className={`space-y-3 ${
                isCenter
                  ? "order-1 flex flex-col items-center"
                  : isLeft
                  ? "sm:col-span-6 sm:order-2"
                  : "sm:col-span-6 sm:order-1"
              }`}
            >
              {/* Live Badge */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9.5px] font-extrabold tracking-wider uppercase text-white">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                  LIVE WEBINAR
                </span>
              </div>

              <h3 className="text-lg sm:text-2xl font-black leading-[1.12] text-white">
                Kembangkan Diri, Tingkatkan Karier,
                <br />
                <span style={{ color: heroHighlight }}>Raih Masa Depan!</span>
              </h3>

              <p className={`text-[10.5px] text-white/85 leading-relaxed max-w-md ${isCenter ? "mx-auto" : ""}`}>
                Bergabunglah dalam webinar inspiratif bersama para ahli dan praktisi untuk strategi dan solusi nyata.
              </p>

              {/* 3 Glass Event Info Chips */}
              <div className="grid grid-cols-3 gap-1.5 w-full max-w-md text-left">
                {[
                  { icon: Calendar, label: "Tanggal", val: "24 Mei 2026" },
                  { icon: Clock, label: "Waktu", val: "19.00 WIB" },
                  { icon: Radio, label: "Platform", val: "Zoom Live" },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={chip.label}
                      className="p-1.5 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 flex items-center gap-1.5"
                    >
                      <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                        <Icon className="w-3 h-3 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[7.5px] uppercase font-bold text-white/70 leading-none">
                          {chip.label}
                        </div>
                        <div className="text-[9px] font-extrabold text-white truncate mt-0.5">
                          {chip.val}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className={`flex flex-wrap items-center gap-2.5 pt-1 ${isCenter ? "justify-center" : ""}`}>
                <span
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10.5px] font-extrabold bg-white shadow-md"
                  style={{ color: getLuminance(primaryColor) > 0.72 ? "#0F172A" : primaryColor }}
                >
                  Daftar Sekarang <ArrowRight className="w-3 h-3" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10.5px] font-bold bg-white/15 border border-white/30 text-white">
                  <Play className="w-3 h-3 fill-white" />
                  Tonton Trailer
                </span>
              </div>

              {/* Social Proof */}
              <div className={`flex items-center gap-2 pt-0.5 ${isCenter ? "justify-center" : ""}`}>
                <div className="flex -space-x-1.5">
                  {[
                    "photo-1534528741775-53994a69daeb",
                    "photo-1507003211169-0a1dd7228f2d",
                    "photo-1517841905240-472988babdf9",
                    "photo-1500648767791-00dcc994a43e",
                  ].map((id, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      className="w-5 h-5 rounded-full ring-1 ring-white/80 object-cover"
                      src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=60&h=60&q=70`}
                      alt=""
                    />
                  ))}
                </div>
                <span className="text-[9.5px] font-bold text-white/90">
                  <strong style={{ color: heroHighlight }}>2.500+</strong> Telah mendaftar
                </span>
              </div>
            </div>

            {/* 3-Speaker Composition + Floating Cards */}
            <div
              className={`relative flex items-center justify-center py-3 ${
                isCenter
                  ? "order-2 max-w-sm mx-auto w-full"
                  : isLeft
                  ? "sm:col-span-6 sm:order-1"
                  : "sm:col-span-6 sm:order-2"
              }`}
            >
              {/* Frosted Slanted Backdrop */}
              <div className="relative w-full max-w-[290px] h-[225px] rounded-2xl bg-white/12 border border-white/25 backdrop-blur-md flex items-end justify-center px-3 pt-4 overflow-visible">
                {/* Speaker 2 (Left Back) */}
                <div className="absolute left-3 bottom-4 w-[82px] aspect-3/4 rounded-xl overflow-hidden shadow-lg border border-white/35 -rotate-3 bg-slate-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=75"
                    alt="Speaker 2"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Speaker 3 (Right Back) */}
                <div className="absolute right-3 bottom-4 w-[82px] aspect-3/4 rounded-xl overflow-hidden shadow-lg border border-white/35 rotate-3 bg-slate-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=75"
                    alt="Speaker 3"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Speaker 1 (Center Front) */}
                <div className="relative z-10 w-[112px] aspect-3/4 rounded-xl overflow-hidden shadow-2xl border-2 border-white/60 bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80"
                    alt="Main Speaker"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Floating Card 1: Top Right */}
                <div className="absolute -top-2 -right-2 z-20 bg-white text-slate-900 px-2.5 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-slate-100">
                  <div
                    className="w-5 h-5 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: hexAlpha(primaryColor, 0.14), color: primaryColor }}
                  >
                    <FileText className="w-3 h-3" />
                  </div>
                  <div className="text-left leading-none">
                    <div className="text-[8.5px] font-black">Materi Eksklusif</div>
                    <div className="text-[7px] text-slate-500 mt-0.5">E-book &amp; Template</div>
                  </div>
                </div>

                {/* Floating Card 2: Bottom Left */}
                <div className="absolute -bottom-2 -left-2 z-20 bg-white text-slate-900 px-2.5 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-slate-100">
                  <div
                    className="w-5 h-5 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: hexAlpha(primaryColor, 0.14), color: primaryColor }}
                  >
                    <Mic className="w-3 h-3" />
                  </div>
                  <div className="text-left leading-none">
                    <div className="text-[8.5px] font-black">Pembicara Ahli</div>
                    <div className="text-[7px] text-slate-500 mt-0.5">Praktisi Industri</div>
                  </div>
                </div>

                {/* Floating Card 3: Bottom Right Circle */}
                <div
                  className="absolute -bottom-2 -right-2 z-20 w-12 h-12 rounded-full shadow-lg border-2 border-white flex flex-col items-center justify-center text-white text-center"
                  style={{ backgroundColor: gradStart }}
                >
                  <Users className="w-3 h-3 mb-0.5" />
                  <span className="text-[7px] font-black leading-none">Live Q&amp;A</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curved Wave Separator */}
        <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative block w-full h-7 sm:h-9"
            style={{ fill: effectiveBg }}
          >
            <path d="M0,0 C150,90 400,100 600,60 C800,20 1050,80 1200,40 L1200,120 L0,120 Z" />
          </svg>
        </div>
      </div>

      {/* Mini Stats Strip */}
      <div className="px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        {[
          { num: "2.500+", label: "Peserta Bergabung" },
          { num: "50+", label: "Batch Workshop" },
          { num: "4.9/5", label: "Rating Ulasan" },
          { num: "98.4%", label: "Rekomendasi" },
        ].map((st) => (
          <div
            key={st.label}
            className="p-2 rounded-xl border"
            style={{ backgroundColor: cardBg, borderColor: borderCol }}
          >
            <div
              className="text-xs sm:text-sm font-black"
              style={{ color: darkBg ? heroHighlight : primaryColor }}
            >
              {st.num}
            </div>
            <div className="text-[8.5px] font-medium" style={{ color: pageMuted }}>
              {st.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN ENTRY COMPONENT
   ============================================================================ */
export default function WizardTemplatePreview({
  businessType,
  templateVersionId,
  layoutAlignment,
  siteTitle,
  primaryColor,
  secondaryColor,
  backgroundColor,
  showBrandingMark = true,
}: WizardTemplatePreviewProps) {
  const templateKey = resolveTemplateKey(businessType, templateVersionId);

  const defaultTitles: Record<string, string> = {
    webitalk: "WebiTalk",
    readly: "Readly",
    mode: "MODE.",
    lumiere: "LUMIÈRE",
    smilecare: "SmileCare",
    classic: "Klinik Gigi Sehat",
    vetcare: "VetCare",
    anabul: "Anabul 24H",
    petcare: "PetCare",
  };

  const defaultBackgrounds: Record<string, string> = {
    lumiere: "#0B1424",
    mode: "#F6F4F0",
    petcare: "#FAF8F5",
    anabul: "#FAF8F5",
  };

  const displayTitle = siteTitle?.trim() || defaultTitles[templateKey] || "PetCare";
  const effectiveBg = backgroundColor || defaultBackgrounds[templateKey] || "#FFFFFF";

  const sharedProps: InternalPreviewProps = {
    layoutAlignment,
    displayTitle,
    primaryColor,
    secondaryColor,
    effectiveBg,
  };

  return (
    <div
      className="relative w-full rounded-2xl border border-black/15 shadow-md overflow-hidden transition-all duration-300 select-none"
      style={{ backgroundColor: effectiveBg }}
    >
      {showBrandingMark && <InstanPageMark isEditor variant="contained" />}

      {templateKey === "petcare" && <PetcareAnabulPreview {...sharedProps} isAnabul={false} />}
      {templateKey === "anabul" && <PetcareAnabulPreview {...sharedProps} isAnabul={true} />}
      {templateKey === "vetcare" && <VetcarePreview {...sharedProps} />}
      {templateKey === "classic" && <KlinikGigiClassicPreview {...sharedProps} />}
      {templateKey === "smilecare" && <SmilecarePreview {...sharedProps} />}
      {templateKey === "lumiere" && <LumierePreview {...sharedProps} />}
      {templateKey === "mode" && <ModePreview {...sharedProps} />}
      {templateKey === "readly" && <ReadlyPreview {...sharedProps} />}
      {templateKey === "webitalk" && <WebitalkPreview {...sharedProps} />}
    </div>
  );
}
