// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, ArrowRight, Activity, Smile, Heart, Shield, CheckCircle } from "lucide-react";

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
          className="py-16 md:py-24 bg-[#f8f9ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00685f]/10 text-[#00685f] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0b1c30] tracking-tight">
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p className="text-sm sm:text-base text-[#3d4947] leading-relaxed">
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((item: ServiceItem, idx: number) => {
                const isWide = item.isWide || idx === services.length - 1;
                return (
                  <div
                    key={idx}
                    className={`bg-white p-7 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-[#00685f]/10 flex flex-col justify-between group ${
                      isWide && services.length % 3 !== 0 ? "md:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:gap-8" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center group-hover:bg-[#00685f] group-hover:text-white transition-colors shadow-xs">
                          <Activity className="w-6 h-6" />
                        </div>
                        {item.badge && (
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#e5eeff] text-[#00685f]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0b1c30] group-hover:text-[#00685f] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#576065] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-2 border-t border-slate-100 sm:border-t-0 sm:mt-0 sm:pt-0">
                      <a
                        href={item.linkHref || "#appointment"}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00685f] hover:text-[#008378] group-hover:translate-x-1 transition-transform"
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
