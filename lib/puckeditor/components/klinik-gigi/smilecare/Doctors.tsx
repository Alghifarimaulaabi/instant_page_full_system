// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, Award } from "lucide-react";

type DoctorItem = {
  name: string;
  role: string;
  experience: string;
  imageUrl: string;
  badge?: string;
};

export type SmilecareDoctorsProps = {
  badge: string;
  heading: string;
  subheading: string;
  doctors: DoctorItem[];
};

export const doctorsComponents: Config["components"] = {
  Smilecare_Doctors: {
    label: "🦷 Dokter Spesialis (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      doctors: {
        type: "array",
        label: "Daftar Dokter",
        arrayFields: {
          name: { type: "text", label: "Nama Dokter" },
          role: { type: "text", label: "Spesialisasi / Gelar" },
          experience: { type: "text", label: "Pengalaman (contoh: 12+ Tahun)" },
          imageUrl: { type: "text", label: "URL Foto Dokter" },
          badge: { type: "text", label: "Tag / Sertifikasi (Opsional)" },
        },
        getItemSummary: (item: DoctorItem) => item.name || "Dokter Gigi",
        defaultItemProps: {
          name: "drg. Nama Dokter, Sp.Ort",
          role: "Dokter Gigi Spesialis",
          experience: "10+ Tahun Pengalaman",
          imageUrl: "https://placehold.co/400x500/00685f/ffffff?text=Dokter+Gigi",
        },
      },
    },
    defaultProps: {
      badge: "Medical Team",
      heading: "Meet Our Experts",
      subheading: "Highly qualified specialists dedicated to crafting your healthiest, brightest smile.",
      doctors: [
        {
          name: "Dr. Sarah Johnson, DDS",
          role: "Lead Orthodontist (Spesialis Behel)",
          experience: "12+ Years Experience",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAn3NKZy1IF45wikkBtHy1STdwZtVrbHr42j_Ys5hhF10z0lcpF7w_cjtXDFMjqFpv8XxSEh1WZHFwv138W2eLbqDQA10EVMH-PJYy-vb1X8NOrfBI4r_PK6CRCtqOBaYoaTVZRJVww0jvm_Wl1IqkX45oujY0tgCQ8PvJ9bPw1UVrMf7u1A4raWID24pU7cE9tLTlj3BAEvXJ-2E9_V4pqIFMs9uibF1nOxKDErcoXXjExZcKtZP79",
          badge: "Lead Specialist",
        },
        {
          name: "Dr. Michael Chen, DMD",
          role: "Cosmetic & Veneer Dentist",
          experience: "10+ Years Experience",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuC-MCR6IE2ZyhKfPYxxeHKyQ2DEAsTx5ugKhQQObcH4c7GXoFtMNGy9754W-0SuUNgPr88E0E_g5hwqeARN-VCDlXoFHTACiVesfAWUZ26HvKLEHe0yRN6ExIocf8DOE2_9vD1Ty3O2Xrroc9vPnVCtjlWMx4oAUzW5Ux7HPAzRSuCztTf1dmUWw-LZYy2r-rjeDEXe04CDY5R6_asjltVw2RgUQol04QFdzOqaPu-8hqlg9za7ITtP",
          badge: "Aesthetic Pro",
        },
        {
          name: "Dr. Emily Davis, DDS",
          role: "Pediatric Dentist (Gigi Anak)",
          experience: "8+ Years Experience",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB6A2y33fO_36xXlLeoQqKoVmjC9KGJMc4S0Sv6ZgPaQ8wolD_alA9G3Z_gb9swtaN72iATGT0FnajQ2PUyy_4byIfI6vebfv4LERInYKeWFj6WcEF-lp5YTHQ1yGY2V8MDGgBv8jfr3JE0lIu4_BbJ5-lG6Gbgcgq7LtA6sxek66_PUAG4QQS6eEiF-hjng4tnVuQJu2nEVYTOe-D2YsMPWX8Pn24bX6BN2FLl7BsODH58nbDTZT8y",
          badge: "Child Friendly",
        },
      ],
    },
    render: ({
      badge,
      heading,
      subheading,
      doctors = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="doctors"
          className="py-16 md:py-24"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg-low, #eff4ff)",
            paddingTop: "4rem",
            paddingBottom: "5rem",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3" style={{ textAlign: "center", maxWidth: "42rem", margin: "0 auto 3.5rem auto" }}>
              <div
                className="sc-badge inline-flex items-center gap-1.5"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  backgroundColor: "var(--sc-primary-light, #e5eeff)",
                  color: "var(--sc-primary, #00685f)",
                  padding: "0.375rem 1rem",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2
                className="sc-section-title text-2xl sm:text-4xl font-black tracking-tight"
                style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900, margin: "0 0 0.75rem 0" }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                className="sc-section-subtitle text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--sc-text-variant, #3d4947)", margin: 0 }}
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

            {/* Doctors Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: "grid", gap: "2rem" }}>
              {doctors.map((doc: DoctorItem, idx: number) => (
                <div
                  key={idx}
                  className="sc-doctor-card rounded-3xl overflow-hidden shadow-sm transition-all duration-300 group flex flex-col justify-between"
                  style={{
                    backgroundColor: "var(--sc-card-bg, #ffffff)",
                    borderRadius: "1.5rem",
                    border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div className="aspect-4/3 sm:aspect-1/1 overflow-hidden relative bg-slate-100" style={{ height: "240px", overflow: "hidden", position: "relative" }}>
                    <img
                      src={doc.imageUrl}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {doc.badge && (
                      <span
                        className="absolute top-3 right-3 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full text-white"
                        style={{
                          position: "absolute",
                          top: "0.75rem",
                          right: "0.75rem",
                          backgroundColor: "rgba(0,0,0,0.7)",
                          borderRadius: "9999px",
                          padding: "0.25rem 0.75rem",
                          fontSize: "0.625rem",
                          fontWeight: 800,
                        }}
                      >
                        {doc.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-6 text-center space-y-2" style={{ padding: "1.5rem", textAlign: "center" }}>
                    <h3
                      className="text-lg sm:text-xl font-black"
                      style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900, margin: "0 0 0.25rem 0" }}
                    >
                      {doc.name}
                    </h3>
                    <p
                      className="text-xs sm:text-sm font-bold"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 700, margin: "0 0 0.5rem 0" }}
                    >
                      {doc.role}
                    </p>
                    <p
                      className="text-xs font-medium flex items-center justify-center gap-1"
                      style={{
                        color: "var(--sc-text-muted, #576065)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.25rem",
                        margin: 0,
                      }}
                    >
                      <Award className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                      <span>{doc.experience}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
