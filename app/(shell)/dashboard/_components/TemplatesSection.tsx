"use client";

import React, { useState } from "react";
import {
  Shield,
  Zap,
  Sparkles,
  CheckCircle2,
  Heart,
  BookOpen,
  Video,
  Ticket,
  Plus,
  Eye,
  Search,
  X,
  Check,
  LayoutTemplate,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

interface TemplatesSectionProps {
  onUseTemplate: (businessTypeId: string) => void;
}

export interface TemplateItem {
  id: string;
  name: string;
  category: "Klinik" | "Kuliner" | "Fashion" | "Digital" | "Event" | "Jasa";
  categoryLabel: string;
  badge: string;
  desc: string;
  imageSrc: string;
  icon: React.ReactNode;
  features: string[];
  available: boolean;
}

function getTemplates(locale: string): TemplateItem[] {
  const isEn = locale === "en";

  return [
    {
      id: "smilecare",
      name: "SmileCare Dental Premium",
      category: "Klinik",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      badge: isEn ? "Modern Dental Clinic" : "Klinik Gigi Modern",
      desc: isEn
        ? "Modern bento grid design featuring specialist showcase, 5-star patient reviews, & instant WhatsApp booking."
        : "Desain modern bento grid dengan showcase spesialis, testimoni pasien bintang 5, & booking instan.",
      imageSrc:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn",
      icon: <Sparkles className="w-4 h-4 text-teal-500" />,
      features: isEn
        ? ["Bento Grid Highlights", "Specialist Showcase", "Gallery & Testimonials"]
        : ["Bento Grid Keunggulan", "Showcase Spesialis", "Galeri & Testimoni"],
      available: true,
    },
    {
      id: "classic",
      name: isEn ? "Classic Clinic (Dental & Medical)" : "Classic Clinic (Klinik Gigi & Umum)",
      category: "Klinik",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      badge: isEn ? "Clinic & Medical" : "Klinik & Medis",
      desc: isEn
        ? "Clean, clinical layout tailored for specialist consultation scheduling and healthcare trust."
        : "Desain bersih & higienis untuk reservasi jadwal konsultasi spesialis gigi & kesehatan.",
      imageSrc: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
      icon: <Shield className="w-4 h-4 text-emerald-500" />,
      features: isEn
        ? ["WhatsApp Booking Form", "Doctor Schedule", "Hygienic Layout"]
        : ["Form Reservasi WA", "Jadwal Dokter", "Tampilan Higienis"],
      available: true,
    },
    {
      id: "petcare",
      name: isEn ? "Petcare Modern (Veterinary Clinic)" : "Petcare Modern (Klinik Hewan)",
      category: "Klinik",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      badge: "Pet Care & Vet",
      desc: isEn
        ? "Warm and welcoming design crafted for veterinary clinics, vets, pet shops, and grooming services."
        : "Desain hangat dan ramah khusus untuk klinik hewan, dokter hewan, petshop, & grooming.",
      imageSrc: "/assets/petcare_preview.jpg",
      icon: <Heart className="w-4 h-4 text-rose-500" />,
      features: isEn
        ? ["Pet Appointment Form", "Grooming Services", "Owner Reviews"]
        : ["Form Janji Temu Pet", "Layanan Grooming", "Ulasan Owners"],
      available: true,
    },
    {
      id: "vetcare",
      name: isEn ? "Vetcare Pro (Veterinary Clinic)" : "Vetcare Pro (Klinik Hewan)",
      category: "Klinik",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      badge: isEn ? "Vet Care & Medical" : "Vet Care & Medis",
      desc: isEn
        ? "An authoritative, credible design built for veterinary specialists and animal hospitals."
        : "Desain elegan dan terpercaya khusus untuk klinik dokter hewan profesional.",
      imageSrc: "/assets/vetcare_preview.jpg",
      icon: <Shield className="w-4 h-4 text-emerald-500" />,
      features: isEn
        ? ["Vet About Us", "Vet Doctors Grid", "Gallery Carousel"]
        : ["Vet About Us", "Vet Doctors Grid", "Gallery Carousel"],
      available: true,
    },
    {
      id: "kuliner",
      name: isEn ? "Restaurant & Artisan Cafe" : "Restoran & Artisan Cafe",
      category: "Kuliner",
      categoryLabel: isEn ? "Culinary" : "Kuliner",
      badge: isEn ? "Cafe & Dining" : "Cafe & Resto",
      desc: isEn
        ? "Aesthetic food & drink showcase featuring quick direct ordering and table booking via WhatsApp."
        : "Showcase menu makanan & minuman estetik dengan tombol order cepat langsung ke WhatsApp.",
      imageSrc: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      features: isEn
        ? ["Menu Catalog", "Direct WhatsApp Order", "Table Reservation"]
        : ["Katalog Menu", "Order Direct WA", "Pemesanan Meja"],
      available: false,
    },
    {
      id: "fashion",
      name: isEn ? "Fashion & Lifestyle Boutique" : "Fashion & Boutique",
      category: "Fashion",
      categoryLabel: "Fashion",
      badge: isEn ? "Modern Lookbook" : "Lookbook Modern",
      desc: isEn
        ? "High-aesthetic product catalog with editorial lookbook visuals for fashion and lifestyle apparel."
        : "Katalog produk elegan dengan visual lookbook melimpah untuk brand fashion & lifestyle.",
      imageSrc: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
      icon: <Sparkles className="w-4 h-4 text-purple-500" />,
      features: isEn
        ? ["Lookbook Photo Grid", "Quick Order Chat", "Promotion Highlights"]
        : ["Grid Photo Lookbook", "Quick Order Chat", "Highlight Promo"],
      available: false,
    },
    {
      id: "ebook",
      name: isEn ? "Ebook & Digital Product Launch" : "Ebook & Digital Magnet",
      category: "Digital",
      categoryLabel: "Digital",
      badge: isEn ? "Digital Product" : "Produk Digital",
      desc: isEn
        ? "High-converting layout for promoting digital books, PDF guides, courses, or online resources."
        : "Layout konversi tinggi untuk promosi buku digital, panduan PDF, atau materi edukasi online.",
      imageSrc: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
      icon: <BookOpen className="w-4 h-4 text-blue-500" />,
      features: isEn
        ? ["Chapter Preview Outline", "Download Sample", "WhatsApp Checkout"]
        : ["Preview Outlines", "Download Sample", "Form Checkout WA"],
      available: false,
    },
    {
      id: "webinar",
      name: isEn ? "Webinar & Online Class" : "Webinar & Online Class",
      category: "Event",
      categoryLabel: "Event",
      badge: isEn ? "Webinar & Class" : "Webinar & Class",
      desc: isEn
        ? "Registration page for bootcamps, workshops, and webinars with agenda and speaker highlights."
        : "Halaman pendaftaran kelas online & webinar profesional untuk mengumpulkan calon peserta.",
      imageSrc: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
      icon: <Video className="w-4 h-4 text-indigo-500" />,
      features: isEn
        ? ["Speaker Profiles", "Class Curriculum", "Registration Form"]
        : ["Profil Speakers", "Silabus Kelas", "Form Pendaftaran"],
      available: false,
    },
    {
      id: "event",
      name: isEn ? "Concert & Festival Ticketing" : "Concert & Ticket Festival",
      category: "Event",
      categoryLabel: "Event",
      badge: isEn ? "Event & Tickets" : "Event & Hiburan",
      desc: isEn
        ? "Vibrant, high-energy layout for music concerts, conferences, festivals, and ticket bookings."
        : "Layout dinamis dan atraktif untuk konser musik, pameran, festival, & registrasi tiket.",
      imageSrc: "/assets/themes_thumbs/tema-event-thumbs.jpg",
      icon: <Ticket className="w-4 h-4 text-orange-500" />,
      features: isEn
        ? ["Artist Line-up", "Countdown Timer", "Location & Directions"]
        : ["Line-up Performers", "Widget Countdown", "Peta Lokasi Google Maps"],
      available: false,
    },
    {
      id: "jasa",
      name: isEn ? "Professional Services & Agency" : "Jasa Profesional & Layanan",
      category: "Jasa",
      categoryLabel: isEn ? "Services" : "Jasa",
      badge: isEn ? "Consultant & Services" : "Konsultan & Jasa",
      desc: isEn
        ? "Trust-building layout with client testimonials, value propositions, and free consultation booking."
        : "Layout trust-building dengan testimoni pelanggan, daftar keunggulan, dan form konsultasi.",
      imageSrc: "/assets/about_card_left.png",
      icon: <CheckCircle2 className="w-4 h-4 text-teal-500" />,
      features: isEn
        ? ["Trust Building Section", "Client Reviews", "WhatsApp Consultation"]
        : ["Trust-Building Section", "Review Testimoni", "Konsultasi Gratis WA"],
      available: false,
    },
  ];
}

const CATEGORY_TABS = [
  { key: "Semua", labelEn: "All", labelId: "Semua" },
  { key: "Klinik", labelEn: "Clinic", labelId: "Klinik" },
  { key: "Kuliner", labelEn: "Culinary", labelId: "Kuliner" },
  { key: "Fashion", labelEn: "Fashion", labelId: "Fashion" },
  { key: "Digital", labelEn: "Digital", labelId: "Digital" },
  { key: "Event", labelEn: "Event", labelId: "Event" },
  { key: "Jasa", labelEn: "Services", labelId: "Jasa" },
] as const;

export default function TemplatesSection({ onUseTemplate }: TemplatesSectionProps) {
  const t = useTranslations("Dashboard.templates");
  const locale = useLocale();
  const templates = getTemplates(locale);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);

  // Filter templates based on category & search query
  const filteredTemplates = templates.filter((tpl) => {
    const matchesCategory = selectedCategory === "Semua" || tpl.category === selectedCategory;
    const matchesSearch =
      tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="border-b border-[var(--line)] pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight flex items-center gap-2.5">
            <LayoutTemplate className="w-6 h-6 text-emerald-500" />
            {t("title")}
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            {t("subtitle")}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORY_TABS.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.key
                ? "bg-emerald-600 text-white shadow-xs"
                : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] border border-[var(--line)] hover:border-emerald-500/40"
            }`}
          >
            {locale === "en" ? cat.labelEn : cat.labelId}
          </button>
        ))}
      </div>

      {/* Empty Search State */}
      {filteredTemplates.length === 0 && (
        <div className="p-12 text-center border border-dashed border-[var(--line)] rounded-2xl bg-[var(--surface-soft)] space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[var(--ink)]">{t("emptyTitle")}</h3>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto">
            {t("emptyDesc", { query: searchQuery })}
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Semua");
            }}
            className="px-4 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] hover:border-emerald-500 transition cursor-pointer"
          >
            {t("resetFilter")}
          </button>
        </div>
      )}

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((tpl) => (
          <div
            key={tpl.id}
            className="group relative flex flex-col justify-between border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:border-emerald-500/50"
          >
            {/* Image Preview Header */}
            <div className="relative w-full aspect-16/10 overflow-hidden bg-[var(--surface-soft)] border-b border-[var(--line)] group">
              <img
                src={tpl.imageSrc}
                alt={tpl.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                }}
              />

              {/* Badge Tag */}
              <div className="absolute top-2.5 right-2.5 z-10 flex gap-1 items-center">
                {!tpl.available && (
                  <span className="px-2 py-0.5 text-[9px] font-extrabold rounded-md bg-rose-600 text-white border border-rose-500 shadow-xs">
                    {t("notAvailable")}
                  </span>
                )}
                <span className="px-2.5 py-1 text-[10px] font-extrabold rounded-full bg-black/75 text-white backdrop-blur-md border border-white/20 shadow-xs">
                  {tpl.badge}
                </span>
              </div>

               {/* Hover Actions Overlay */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-3">
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(tpl)}
                  className={`px-3.5 py-2 bg-white !text-slate-950 dark:!text-slate-950 hover:bg-slate-100 font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                    !tpl.available ? "w-4/5 justify-center py-2.5" : ""
                  }`}
                  style={{ color: "#090d16" }}
                >
                  <Eye className="w-3.5 h-3.5 !text-slate-950 dark:!text-slate-950 shrink-0" style={{ color: "#090d16" }} />
                  <span className="!text-slate-950 dark:!text-slate-950 font-bold" style={{ color: "#090d16" }}>
                    {tpl.available ? t("preview") : t("viewPreview")}
                  </span>
                </button>
                {tpl.available && (
                  <button
                    type="button"
                    onClick={() => onUseTemplate(tpl.id)}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" /> {t("use")}
                  </button>
                )}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] shrink-0">
                    {tpl.icon}
                  </div>
                  <h3 className="text-sm font-extrabold text-[var(--ink)] line-clamp-1 group-hover:text-emerald-600 transition-colors">
                    {tpl.name}
                  </h3>
                </div>

                <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                  {tpl.desc}
                </p>

                {/* Features Bullets */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {tpl.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)] flex items-center gap-1"
                    >
                      <Check className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Button */}
              <div className="pt-3 border-t border-[var(--line)]">
                {tpl.available ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tpl)}
                      className="p-2.5 border border-[var(--line)] bg-[var(--surface-soft)] hover:bg-[var(--surface)] hover:border-emerald-500 text-[var(--ink)] hover:text-emerald-500 rounded-xl transition cursor-pointer shrink-0 shadow-xs flex items-center justify-center"
                      title={t("previewImageTitle")}
                      aria-label={t("previewImageTitle")}
                    >
                      <Eye className="w-4 h-4 text-[var(--ink)] hover:text-emerald-500" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onUseTemplate(tpl.id)}
                      className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> {t("use")}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(tpl)}
                    className="w-full py-2.5 px-3 border border-[var(--line)] bg-[var(--surface-soft)] hover:bg-[var(--surface)] hover:border-emerald-500 text-[var(--ink)] hover:text-emerald-500 rounded-xl transition flex items-center justify-center gap-1.5 font-bold text-xs cursor-pointer shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{t("viewPreview")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX PREVIEW MODAL */}
      {previewTemplate && (
        <div className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
          <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[var(--line)] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)]">
                  {previewTemplate.icon}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[var(--ink)]">
                    {previewTemplate.name}
                  </h3>
                  <span className="text-xs text-[var(--muted)]">
                    {t("categoryLabel")}: {previewTemplate.categoryLabel || previewTemplate.category} · {previewTemplate.badge}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="p-2 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--surface)] transition cursor-pointer"
                title={t("closeModal")}
              >
                <X className="w-5 h-5 text-[var(--ink)]" />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--line)] bg-slate-900 shadow-inner">
                <img
                  src={previewTemplate.imageSrc}
                  alt={previewTemplate.name}
                  className="w-full h-auto object-contain max-h-[55vh] mx-auto"
                />
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  {t("descTitle")}
                </h4>
                <p className="text-xs text-[var(--ink)] leading-relaxed">
                  {previewTemplate.desc}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  {t("featuresTitle")}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {previewTemplate.features.map((feat) => (
                    <div
                      key={feat}
                      className="p-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-bold text-[var(--ink)] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
             {/* Modal Footer Actions */}
            <div className="px-6 py-4 border-t border-[var(--line)] bg-[var(--surface-soft)] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className={`px-4 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-soft)] rounded-xl text-xs font-bold transition cursor-pointer ${
                  !previewTemplate.available ? "w-full text-center" : ""
                }`}
              >
                {t("closePreview")}
              </button>
              {previewTemplate.available && (
                <button
                  type="button"
                  onClick={() => {
                    const tplId = previewTemplate.id;
                    setPreviewTemplate(null);
                    onUseTemplate(tplId);
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {t("useThisTemplate")}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

