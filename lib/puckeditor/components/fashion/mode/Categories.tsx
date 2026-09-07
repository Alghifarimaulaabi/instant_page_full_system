// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { imageField } from "@/lib/puckeditor/fields";
import { ArrowUpRight } from "lucide-react";

type CategoryItem = {
  title: string;
  subtitle: string;
  itemCount: string;
  imageUrl: string;
  href: string;
};

export type ModeCategoriesProps = {
  eyebrow: string;
  heading: string;
  description: string;
  categories: CategoryItem[];
};

export const categoriesComponents: Config["components"] = {
  Mode_Categories: {
    label: "👗 Kategori Koleksi (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Bagian" },
      description: { type: "textarea", label: "Deskripsi Bagian" },
      categories: {
        type: "array",
        label: "Daftar Kartu Kategori",
        arrayFields: {
          title: { type: "text", label: "Nama Kategori" },
          subtitle: { type: "text", label: "Sub-keterangan" },
          itemCount: { type: "text", label: "Jumlah Item (contoh: 24 Pieces)" },
          imageUrl: imageField("Foto Kategori"),
          href: { type: "text", label: "Link Kategori" },
        },
        getItemSummary: (item: CategoryItem) => item.title || "Category",
        defaultItemProps: {
          title: "New Category",
          subtitle: "Curated Series",
          itemCount: "18 Pieces",
          imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
          href: "#shop",
        },
      },
    },
    defaultProps: {
      eyebrow: "CURATED SERIES",
      heading: "Explore By Category",
      description: "Dari jas potongan presisi hingga aksesori kulit pilihan, temukan busana yang melengkapi karakter elegan Anda.",
      categories: [
        {
          title: "Tailored Outerwear",
          subtitle: "Wool Blazers & Trench Coats",
          itemCount: "16 Pieces",
          imageUrl:
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
          href: "#shop",
        },
        {
          title: "Minimalist Essentials",
          subtitle: "Organic Silk-Cotton & Knitwear",
          itemCount: "24 Pieces",
          imageUrl:
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
          href: "#shop",
        },
        {
          title: "Silhouettes & Trousers",
          subtitle: "Pleated Trousers & Midis",
          itemCount: "18 Pieces",
          imageUrl:
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
          href: "#shop",
        },
        {
          title: "Leather & Accents",
          subtitle: "Structured Totes & Gold Hoops",
          itemCount: "12 Pieces",
          imageUrl:
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
          href: "#shop",
        },
      ],
    },
    render: ({
      eyebrow = "CURATED SERIES",
      heading = "Explore By Category",
      description = "Dari jas potongan presisi hingga aksesori kulit pilihan...",
      categories = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="collection"
          className="py-16 sm:py-24 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container space-y-10 sm:space-y-14">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <span
                  className="text-[11px] font-semibold tracking-[0.24em] uppercase"
                  style={{ color: "var(--mode-primary, #B38B6D)" }}
                >
                  <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                </span>
                <h2
                  className="mode-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight"
                  style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>
              </div>

              <p
                className="text-xs sm:text-sm max-w-md font-normal leading-relaxed"
                style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.7))" }}
              >
                <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
              </p>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat: CategoryItem, idx: number) => (
                <a
                  key={idx}
                  href={cat.href || "#shop"}
                  className="mode-img-zoom group relative flex flex-col justify-between rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 aspect-3/4 no-underline"
                  style={{
                    backgroundColor: "var(--mode-surface-soft, #EFECE6)",
                    border: "1px solid var(--mode-border, rgba(26,25,24,0.1))",
                  }}
                >
                  {/* Background Photo */}
                  <img
                    src={cat.imageUrl}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.02]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Gradient Shadow Overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(26,25,24,0.15) 0%, rgba(26,25,24,0.1) 40%, rgba(26,25,24,0.85) 100%)",
                    }}
                  />

                  {/* Top Badge (Item count) */}
                  <div className="relative z-10 p-5 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.16em] uppercase px-3 py-1 rounded-full bg-white/90 text-[#1A1918] backdrop-blur-md shadow-xs">
                      {cat.itemCount}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#1A1918] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="relative z-10 p-5 space-y-1 text-white">
                    <h3
                      className="mode-serif text-xl sm:text-2xl font-normal leading-tight"
                      style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-white/80 font-normal tracking-wide">
                      {cat.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
