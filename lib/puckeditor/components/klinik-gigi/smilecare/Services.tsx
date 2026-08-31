// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, ArrowRight, Activity } from "lucide-react";

type ServiceItem = {
  title: string;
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
    label: "🦷 Layanan Gigi (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      services: {
        type: "array",
        label: "Daftar Layanan",
        arrayFields: {
          title: { type: "text", label: "Nama Layanan" },
          description: { type: "textarea", label: "Deskripsi Singkat" },
          linkLabel: { type: "text", label: "Label Link" },
          linkHref: { type: "text", label: "Link Tujuan" },
          badge: { type: "text", label: "Badge / Tag Tambahan (Opsional)" },
        },
        getItemSummary: (item: ServiceItem) => item.title || "Layanan Gigi",
        defaultItemProps: {
          title: "Layanan Baru",
          description: "Perawatan gigi dengan dokter spesialis berpengalaman.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
        },
      },
    },
    defaultProps: {
      badge: "Our Treatments",
      heading: "Our Premium Services",
      subheading: "Comprehensive dental care tailored to your specific needs and comfort.",
      services: [
        {
          title: "Scaling & Cleaning",
          description: "Professional removal of plaque and tartar for healthier gums and fresher breath.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Rutin",
        },
        {
          title: "Dental Filling",
          description: "Tooth-colored composite fillings to restore decayed teeth invisibly and strongly.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Restorasi",
        },
        {
          title: "Teeth Whitening",
          description: "Advanced laser & bleaching techniques for an instantly brighter white smile.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Estetik",
        },
        {
          title: "Veneers Porcelain",
          description: "Custom-made shells to cover imperfections and create a symmetrical smile.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Premium",
        },
        {
          title: "Braces & Aligners",
          description: "Traditional braces and modern clear aligners for perfect orthodontic alignment.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Ortodonti",
        },
        {
          title: "Dental Checkup & X-Ray",
          description: "Comprehensive oral examinations, panoramic digital X-rays, and consultation.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Diagnostik",
        },
        {
          title: "Children's Dentistry",
          description: "Gentle, fun, and educational dental care for your little ones to build healthy habits early.",
          linkLabel: "Learn more →",
          linkHref: "#appointment",
          badge: "Pediatrik",
          isWide: true,
        },
      ],
    },
    render: ({
      badge,
      heading,
      subheading,
      services = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="services"
          className="py-16 md:py-24"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg, #f8f9ff)",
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

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ display: "grid", gap: "1.5rem" }}>
              {services.map((item: ServiceItem, idx: number) => {
                const isWide = item.isWide || idx === services.length - 1;
                return (
                  <div
                    key={idx}
                    className={`sc-service-card rounded-3xl p-7 shadow-sm transition-all duration-300 group ${
                      isWide && services.length % 3 !== 0 ? "md:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:gap-8" : ""
                    }`}
                    style={{
                      backgroundColor: "var(--sc-card-bg, #ffffff)",
                      borderRadius: "1.5rem",
                      padding: "1.75rem",
                      border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                      display: "flex",
                      flexDirection: isWide && services.length % 3 !== 0 ? "row" : "column",
                      justifyContent: "space-between",
                      gap: "1rem",
                    }}
                  >
                    <div className="space-y-3" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      <div className="flex items-center justify-between" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs"
                          style={{
                            width: "3rem",
                            height: "3rem",
                            borderRadius: "1rem",
                            backgroundColor: "var(--sc-primary-light, #e5eeff)",
                            color: "var(--sc-primary, #00685f)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Activity className="w-6 h-6" />
                        </div>
                        {item.badge && (
                          <span
                            className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: "var(--sc-primary-light, #e5eeff)",
                              color: "var(--sc-primary, #00685f)",
                              borderRadius: "9999px",
                              padding: "0.125rem 0.625rem",
                              fontSize: "0.625rem",
                              fontWeight: 700,
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3
                        className="text-lg sm:text-xl font-extrabold"
                        style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 800, margin: 0 }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-xs sm:text-sm leading-relaxed"
                        style={{ color: "var(--sc-text-muted, #576065)", margin: 0 }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-2 sm:mt-0 sm:pt-0" style={{ paddingTop: "0.5rem" }}>
                      <a
                        href={item.linkHref || "#appointment"}
                        className="inline-flex items-center gap-1.5 text-xs font-bold transition-transform"
                        style={{
                          color: "var(--sc-primary, #00685f)",
                          fontWeight: 700,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.375rem",
                        }}
                      >
                        <span>{item.linkLabel || "Learn more"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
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
