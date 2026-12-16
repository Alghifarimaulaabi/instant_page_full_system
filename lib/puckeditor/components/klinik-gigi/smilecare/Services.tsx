"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Clock, Tag, Sparkles } from "lucide-react";

type ServiceItem = {
  title: string;
  category: string;
  price: string;
  duration: string;
  description: string;
  linkLabel: string;
  linkHref: string;
  badge?: string;
  isWide?: boolean;
};

export type SmilecareServicesProps = {
  badge: string;
  heading: string;
  subheading: string;
  services: ServiceItem[];
};

export const servicesComponents: Config["components"] = {
  Smilecare_Services: {
    label: "🦷 Katalog Layanan & Biaya (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      services: {
        type: "array",
        label: "Daftar Layanan Gigi",
        arrayFields: {
          title: { type: "text", label: "Nama Layanan" },
          category: { type: "text", label: "Kategori / Spesialisasi" },
          price: { type: "text", label: "Estimasi Biaya (contoh: Mulai Rp 350.000)" },
          duration: { type: "text", label: "Durasi Tindakan (contoh: 45 Menit)" },
          description: { type: "textarea", label: "Deskripsi Lengkap" },
          linkLabel: { type: "text", label: "Label Tombol Booking" },
          linkHref: { type: "text", label: "Link Tujuan" },
          badge: { type: "text", label: "Tag Khusus (Opsional, misal: Populer / Promo)" },
        },
        getItemSummary: (item: ServiceItem) => item.title || "Layanan Gigi",
        defaultItemProps: {
          title: "Layanan Baru",
          category: "Umum",
          price: "Mulai Rp 350.000",
          duration: "45 Menit",
          description: "Perawatan gigi dengan dokter spesialis berpengalaman.",
          linkLabel: "Konsultasi Jadwal →",
          linkHref: "#appointment",
        },
      },
    },
    defaultProps: {
      badge: "Layanan Medis & Estetik",
      heading: "Perawatan Gigi Komprehensif",
      subheading:
        "Dari perawatan preventif rutin hingga rekonstruksi estetik tingkat lanjut, ditangani langsung oleh dokter spesialis.",
      services: [
        {
          title: "Scaling & Swiss AirFlow Polish",
          category: "Preventif & Higienis",
          price: "Mulai Rp 350.000",
          duration: "45 Menit",
          description: "Pembersihan karang gigi ultrasonik + pembersihan noda stain kopi/teh dengan serbuk halus AirFlow tanpa rasa ngilu.",
          linkLabel: "Reservasi Scaling →",
          linkHref: "#appointment",
          badge: "Paling Populer",
        },
        {
          title: "Tambal Gigi Estetik Nano-Composite",
          category: "Restorasi",
          price: "Mulai Rp 450.000 / gigi",
          duration: "30-45 Menit",
          description: "Penambalan gigi berlubang menggunakan resin komposit nano-hybrid sewarna gigi asli, kuat, rapat, dan tahan lama.",
          linkLabel: "Reservasi Tambal →",
          linkHref: "#appointment",
          badge: "Bebas Ngilu",
        },
        {
          title: "Laser Teeth Whitening (Bleaching)",
          category: "Estetik Senyum",
          price: "Mulai Rp 1.850.000",
          duration: "60 Menit",
          description: "Pemutihan gigi in-office dengan teknologi laser dental dingin, meningkatkan kecerahan gigi 4–8 tingkat dalam 1 kali sesi.",
          linkLabel: "Konsultasi Whitening →",
          linkHref: "#appointment",
          badge: "Hasil Instan",
        },
        {
          title: "Invisalign & Behel Gigi (Ortodonti)",
          category: "Spesialis Ortodonti",
          price: "Cicilan 0% Mulai Rp 1.2jt/bln",
          duration: "Sesuai Kasus",
          description: "Perataan susunan gigi berjejal menggunakan aligner transparan Invisalign atau bracket sapphire/self-ligating Damon.",
          linkLabel: "Simulasi 3D Gratis →",
          linkHref: "#appointment",
          badge: "Dokter Sp.Ort",
        },
        {
          title: "Porcelain Veneer E-Max",
          category: "Aesthetic Makeover",
          price: "Konsultasi & Cetak 3D",
          duration: "2 Kunjungan",
          description: "Lapisan porselen tipis presisi tinggi untuk menyempurnakan bentuk, ukuran, warna, serta menutup celah gigi depan secara permanen.",
          linkLabel: "Desain Senyum 3D →",
          linkHref: "#appointment",
          badge: "Garansi Material",
        },
        {
          title: "Perawatan Saluran Akar (Root Canal)",
          category: "Konservasi Gigi (Sp.KG)",
          price: "Mulai Rp 850.000 / saluran",
          duration: "60 Menit",
          description: "Penyelamatan gigi mati atau berlubang dalam agar tidak perlu dicabut, dilakukan dengan anestesi modern minim rasa sakit.",
          linkLabel: "Konsultasi Sp.KG →",
          linkHref: "#appointment",
          badge: "Selamatkan Gigi",
        },
        {
          title: "Klinik Gigi Anak (Pediatric Dentistry)",
          category: "Gigi Anak (Sp.KGA)",
          price: "Mulai Rp 300.000",
          duration: "30-45 Menit",
          description: "Pemeriksaan gigi susu, tambal anak, fluoride application, dan edukasi sikat gigi dengan pendekatan 'Tell-Show-Do' di ruang tematik ceria.",
          linkLabel: "Jadwal Dokter Anak →",
          linkHref: "#appointment",
          badge: "Ramah Anak & Bebas Takut",
          isWide: true,
        },
      ],
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      services = [],
      puck,
      id,
    }: Partial<SmilecareServicesProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="services"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-card-bg, #ffffff)",
            borderBottom: "1px solid var(--sc-border, #e2e8f0)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Section Header */}
            <div
              className="sc-section-header text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5"
              style={{
                textAlign: "center",
                maxWidth: "42rem",
                marginLeft: "auto",
                marginRight: "auto",
                marginBottom: "2.5rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div className="sc-badge" style={{ margin: "0 auto" }}>
                <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2
                className="sc-section-title text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight"
                style={{
                  color: "var(--sc-text, #0f172a)",
                  textAlign: "center",
                  width: "100%",
                  margin: 0,
                }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                className="sc-section-subtitle text-sm sm:text-base leading-relaxed"
                style={{
                  color: "var(--sc-text-variant, #334155)",
                  textAlign: "center",
                  width: "100%",
                  maxWidth: "38rem",
                  marginLeft: "auto",
                  marginRight: "auto",
                  margin: "0 auto",
                }}
              >
                <InlineText
                  id={componentId}
                  propName="subheading"
                  value={subheading}
                  tag="span"
                  multiline
                />
              </p>
            </div>

            {/* Services Grid with Practical Price Transparency */}
            <div className="sc-services-grid">
              {services.map((item: ServiceItem, idx: number) => {
                const isWide = item.isWide || idx === services.length - 1;
                return (
                  <div
                    key={idx}
                    className={`sc-service-card group ${
                      isWide && services.length % 3 !== 0 ? "md:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:gap-8" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Category & Badge Header */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--sc-text-muted, #64748b)" }}>
                          {item.category || "Perawatan Medis"}
                        </span>
                        {item.badge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        className="text-base sm:text-lg font-bold leading-snug"
                        style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm leading-relaxed"
                        style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                      >
                        {item.description}
                      </p>

                      {/* Pricing & Duration Indicators */}
                      <div className="flex items-center gap-3 pt-2 text-xs font-semibold" style={{ color: "var(--sc-text-variant, #334155)" }}>
                        {item.price && (
                          <div className="flex items-center gap-1" style={{ color: "var(--sc-primary, #00685f)" }}>
                            <Tag className="w-3.5 h-3.5" />
                            <span>{item.price}</span>
                          </div>
                        )}
                        {item.duration && (
                          <div className="flex items-center gap-1" style={{ color: "var(--sc-text-muted, #64748b)" }}>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.duration}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Booking Action Link */}
                    <div className="pt-4 mt-2 sm:mt-0 border-t flex items-center justify-between" style={{ borderColor: "var(--sc-border, #e2e8f0)" }}>
                      <a
                        href={item.linkHref || "#appointment"}
                        className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                        style={{ color: "var(--sc-primary, #00685f)", textDecoration: "none" }}
                      >
                        <span>{item.linkLabel || "Konsultasi Jadwal →"}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    },
  },
};
