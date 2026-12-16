"use client";
import React from "react";
import type { Config } from "@puckeditor/core";

export type ModeMarqueeProps = {
  items: { text: string }[];
  speedSeconds: number;
};

export const marqueeComponents: Config["components"] = {
  Mode_Marquee: {
    label: "👗 Marquee Running Ticker (MODE.)",
    fields: {
      items: {
        type: "array",
        label: "Daftar Teks Berjalan",
        arrayFields: {
          text: { type: "text", label: "Teks Pengumuman / Highlight" },
        },
        getItemSummary: (item: { text: string }) => item.text || "Item",
        defaultItemProps: { text: "NEW SEASON ARRIVALS" },
      },
      speedSeconds: {
        type: "number",
        label: "Kecepatan Animasi (Detik)",
        min: 10,
        max: 60,
      },
    },
    defaultProps: {
      items: [
        { text: "NEW SEASON ARRIVALS" },
        { text: "COMPLIMENTARY EXPRESS SHIPPING" },
        { text: "ARTISANAL TAILORING" },
        { text: "100% ETHICAL FABRICS" },
        { text: "EXCLUSIVE ATELIER EDITIONS" },
        { text: "WORLDWIDE CONCIERGE" },
      ],
      speedSeconds: 26,
    },
    render: ({ items = [], speedSeconds = 26 }: Partial<ModeMarqueeProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const repeatedItems = [...items, ...items, ...items, ...items];

      return (
        <section
          id="marquee"
          className="border-y overflow-hidden py-3.5 select-none"
          style={{
            backgroundColor: "var(--mode-secondary, #1A1918)",
            borderColor: "var(--mode-secondary, #1A1918)",
            color: "#FFFFFF",
          }}
        >
          <div
            className="mode-marquee-track flex items-center gap-8 whitespace-nowrap"
            style={{
              animationDuration: `${speedSeconds}s`,
            }}
          >
            {repeatedItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8 shrink-0">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase text-white/90">
                  {item.text}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--mode-primary, #B38B6D)" }}
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        </section>
      );
    },
  },
};
