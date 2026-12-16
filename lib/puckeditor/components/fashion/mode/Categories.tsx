"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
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
      description: "Temukan busana yang melengkapi karakter elegan Anda.",
      categories: [
        {
          title: "Tailored Outerwear",
          subtitle: "Wool Blazers & Trench Coats",
          itemCount: "16 Pieces",
          imageUrl: "/assets/mode-product-blazer.jpg",
          href: "#shop",
        },
        {
          title: "Minimalist Essentials",
          subtitle: "Organic Silk-Cotton & Knitwear",
          itemCount: "24 Pieces",
          imageUrl: "/assets/mode-product-knit.jpg",
          href: "#shop",
        },
        {
          title: "Silhouettes & Trousers",
          subtitle: "Pleated Trousers & Midis",
          itemCount: "18 Pieces",
          imageUrl: "/assets/mode-product-trousers.jpg",
          href: "#shop",
        },
        {
          title: "Leather & Accents",
          subtitle: "Structured Totes & Gold Hoops",
          itemCount: "12 Pieces",
          imageUrl: "/assets/mode-product-bag.jpg",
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
    }: Partial<ModeCategoriesProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="collection"
          className="py-20 sm:py-28 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container space-y-12 sm:space-y-16">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-10">
              <div className="space-y-3.5 max-w-xl">
                <span
                  className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase"
                  style={{ color: "var(--mode-primary, #B38B6D)" }}
                >
                  <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                </span>
                <h2
                  className="mode-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight"
                  style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>
              </div>

              <p
                className="text-xs sm:text-sm md:text-base max-w-md font-normal leading-relaxed"
                style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.75))" }}
              >
                <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
              </p>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {categories.map((cat: CategoryItem, idx: number) => (
                <a
                  key={idx}
                  href={cat.href || "#shop"}
                  className="mode-img-zoom group relative flex flex-col justify-between rounded-xl overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-500 aspect-3/4 sm:aspect-4/5 lg:aspect-3/4 no-underline"
                  style={{
                    backgroundColor: "var(--mode-surface-soft, #EFECE6)",
                    border: "1px solid var(--mode-border, rgba(26,25,24,0.12))",
                  }}
                >
                  {/* Background Photo */}
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    arrayPropName="categories"
                    arrayIndex={idx}
                    src={cat.imageUrl}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.02]"
                  />

                  {/* Gradient Shadow Overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-95 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(26,25,24,0.15) 0%, rgba(26,25,24,0.05) 35%, rgba(26,25,24,0.92) 100%)",
                    }}
                  />

                  {/* Top Badge (Item count) */}
                  <div className="relative z-10 p-6 flex items-center justify-between pointer-events-none">
                    <span
                      className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-none bg-white/95 backdrop-blur-md shadow-xs"
                      style={{ color: "var(--mode-text, #1A1918)" }}
                    >
                      {cat.itemCount}
                    </span>
                    <div className="w-8 h-8 rounded-none bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="relative z-10 p-6 space-y-1.5 text-white pointer-events-none">
                    <h3
                      className="mode-serif text-xl sm:text-2xl font-normal leading-snug"
                      style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-xs text-white/80 font-normal tracking-wide">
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
