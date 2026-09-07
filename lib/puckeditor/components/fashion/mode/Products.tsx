// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { imageField } from "@/lib/puckeditor/fields";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

type ProductItem = {
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  imageUrl: string;
  colors?: string[];
};

export type ModeProductsProps = {
  eyebrow: string;
  heading: string;
  description: string;
  whatsappNumber: string;
  products: ProductItem[];
};

export const productsComponents: Config["components"] = {
  Mode_Products: {
    label: "👗 Katalog New Drops & Produk (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Bagian" },
      description: { type: "textarea", label: "Deskripsi Bagian" },
      whatsappNumber: { type: "text", label: "Nomor WhatsApp Order (+62)" },
      products: {
        type: "array",
        label: "Daftar Produk Pilihan",
        arrayFields: {
          name: { type: "text", label: "Nama Busana / Produk" },
          category: { type: "text", label: "Kategori Produk" },
          price: { type: "text", label: "Harga Jual (contoh: Rp 1.299.000)" },
          originalPrice: { type: "text", label: "Harga Coret (opsional)" },
          badge: { type: "text", label: "Badge Status (contoh: New Drop, Best Seller)" },
          imageUrl: imageField("Foto Busana Produk Asli"),
        },
        getItemSummary: (item: ProductItem) => item.name || "Product",
        defaultItemProps: {
          name: "Minimalist Apparel",
          category: "Tailored",
          price: "Rp 899.000",
          imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
        },
      },
    },
    defaultProps: {
      eyebrow: "NEW SEASON RELEASES",
      heading: "The Autumn Edition",
      description: "Setiap helai dirancang dalam jumlah terbatas untuk menjaga eksklusivitas dan keanggunan siluet Anda.",
      whatsappNumber: "6281234567890",
      products: [
        {
          name: "Oversized Camel Wool Blazer",
          category: "Tailored Outerwear",
          price: "Rp 1.299.000",
          badge: "NEW DROP",
          imageUrl:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85",
          colors: ["#C29B7F", "#1A1918", "#F6F4F0"],
        },
        {
          name: "Ivory Pleated High-Waist Trousers",
          category: "Trousers & Pants",
          price: "Rp 849.000",
          badge: "BEST SELLER",
          imageUrl:
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
          colors: ["#F6F4F0", "#1A1918"],
        },
        {
          name: "Ribbed Silk-Cotton Knit Top",
          category: "Knitwear & Tops",
          price: "Rp 599.000",
          badge: "ESSENTIAL",
          imageUrl:
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
          colors: ["#EFECE6", "#B38B6D", "#1A1918"],
        },
        {
          name: "Structured Calfskin Leather Tote",
          category: "Bags & Leather",
          price: "Rp 1.650.000",
          badge: "LIMITED 15 PCS",
          imageUrl:
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85",
          colors: ["#2C1A0E", "#8C532E"],
        },
        {
          name: "Double-Breasted Trench Coat",
          category: "Tailored Outerwear",
          price: "Rp 1.890.000",
          badge: "ICONIC",
          imageUrl:
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
          colors: ["#C29B7F", "#1A1918"],
        },
        {
          name: "Sculptural Gold Hoop Earrings",
          category: "Jewelry Accents",
          price: "Rp 379.000",
          badge: "ACCESSORY",
          imageUrl:
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",
          colors: ["#D4AF37", "#C0C0C0"],
        },
      ],
    },
    render: ({
      eyebrow = "NEW SEASON RELEASES",
      heading = "The Autumn Edition",
      description = "Setiap helai dirancang dalam jumlah terbatas...",
      whatsappNumber = "6281234567890",
      products = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;
      const cleanWa = (whatsappNumber || "6281234567890").replace(/\D/g, "");

      return (
        <section
          id="shop"
          className="py-16 sm:py-24 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container space-y-10 sm:space-y-14">
            {/* Header */}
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

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {products.map((item: ProductItem, idx: number) => {
                const prefilledMsg = `Halo MODE., saya tertarik memesan produk "${item.name}" (${item.price}). Apakah stok masih tersedia?`;
                const orderWaLink = `https://wa.me/${cleanWa}?text=${encodeURIComponent(prefilledMsg)}`;

                return (
                  <div
                    key={idx}
                    className="group flex flex-col justify-between rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
                    style={{
                      backgroundColor: "var(--mode-surface, #FFFFFF)",
                      border: "1px solid var(--mode-border, rgba(26,25,24,0.1))",
                    }}
                  >
                    {/* Visual Card Photo with Zoom & Badge */}
                    <div className="mode-img-zoom relative w-full aspect-3/4 overflow-hidden bg-[#EFECE6]">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover object-top filter contrast-[1.02]"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80";
                        }}
                      />

                      {/* Status Badge */}
                      {item.badge && (
                        <div className="absolute top-3.5 left-3.5 z-10">
                          <span
                            className="text-[9px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-full bg-white/95 text-[#1A1918] shadow-xs backdrop-blur-xs"
                          >
                            {item.badge}
                          </span>
                        </div>
                      )}

                      {/* Quick Hover Action */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                        <a
                          href={orderWaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-full bg-white text-[#1A1918] font-bold text-xs shadow-lg tracking-wider flex items-center gap-2 hover:bg-[#1A1918] hover:text-white transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>ORDER VIA WA</span>
                        </a>
                      </div>
                    </div>

                    {/* Meta Card Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                          style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.6))" }}
                        >
                          {item.category}
                        </span>
                        {item.colors && (
                          <div className="flex items-center gap-1.5">
                            {item.colors.map((c, cIdx) => (
                              <span
                                key={cIdx}
                                className="w-2.5 h-2.5 rounded-full border border-black/20"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <h3
                        className="mode-serif text-lg font-normal leading-snug line-clamp-1"
                        style={{
                          fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                          color: "var(--mode-text, #1A1918)",
                        }}
                      >
                        {item.name}
                      </h3>

                      <div className="pt-2 border-t flex items-center justify-between" style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.08))" }}>
                        <div className="flex items-baseline gap-2">
                          <span
                            className="text-sm font-bold tracking-tight"
                            style={{ color: "var(--mode-text, #1A1918)" }}
                          >
                            {item.price}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs line-through text-black/40">
                              {item.originalPrice}
                            </span>
                          )}
                        </div>

                        <a
                          href={orderWaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-1 text-inherit hover:opacity-75 transition-opacity"
                        >
                          <span>Beli</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </a>
                      </div>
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
