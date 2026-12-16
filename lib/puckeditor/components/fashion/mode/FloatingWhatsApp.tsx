"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { MessageCircle } from "lucide-react";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";

export type ModeFloatingWhatsAppProps = {
  whatsappNumber: string;
  badgeLabel: string;
  prefillText: string;
  enableBadge: boolean;
};

export const floatingWhatsAppComponents: Config["components"] = {
  Mode_FloatingWhatsApp: {
    label: "👗 Floating WhatsApp Stylist (MODE.)",
    fields: {
      whatsappNumber: { type: "text", label: "Nomor WhatsApp (+62)" },
      badgeLabel: { type: "text", label: "Teks Badge (contoh: Tanya Stylist Kami)" },
      prefillText: { type: "text", label: "Pesan Awal WhatsApp" },
      enableBadge: {
        type: "radio",
        label: "Tampilkan Badge Teks",
        options: [
          { label: "Ya (Pill Lengkap)", value: true },
          { label: "Tidak (Hanya Ikon)", value: false },
        ],
      },
    },
    defaultProps: {
      whatsappNumber: "6281234567890",
      badgeLabel: "Tanya Stylist Kami",
      prefillText: "Halo MODE., saya ingin konsultasi ukuran & ketersediaan koleksi terbaru.",
      enableBadge: true,
    },
    render: function ModeFloatingWhatsAppRender({
      whatsappNumber = "6281234567890",
      badgeLabel = "Tanya Stylist Kami",
      prefillText = "Halo MODE.",
      enableBadge = true,
    }: Partial<ModeFloatingWhatsAppProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const { socialWhatsapp } = useSiteSocial();
      const waLink = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
        prefillText: prefillText || "Halo MODE.",
      });

      return (
        <aside
          aria-label="Personal Stylist Concierge"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 group animate-in fade-in slide-in-from-bottom-3 duration-300 pointer-events-auto"
        >
          {enableBadge && (
            <div
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full shadow-xl text-xs font-bold tracking-wider uppercase backdrop-blur-md transition-all group-hover:scale-105"
              style={{
                backgroundColor: "var(--mode-surface, rgba(255, 255, 255, 0.95))",
                color: "var(--mode-text, #1A1918)",
                border: "1px solid var(--mode-border, rgba(26, 25, 24, 0.1))",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{badgeLabel}</span>
            </div>
          )}

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi Personal Stylist di WhatsApp"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
            style={{
              backgroundColor: "var(--mode-secondary, #1A1918)",
              border: "1.5px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
          </a>
        </aside>
      );
    },
  },
};
