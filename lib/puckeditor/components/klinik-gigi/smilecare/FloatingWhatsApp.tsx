"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { MessageCircle } from "lucide-react";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";

export type SmilecareFloatingWhatsAppProps = {
  phoneNumber: string;
  defaultMessage: string;
  tooltipText: string;
};

export const floatingWhatsAppComponents: Config["components"] = {
  Smilecare_FloatingWhatsApp: {
    label: "🦷 Floating WhatsApp (SmileCare)",
    fields: {
      phoneNumber: { type: "text", label: "Nomor WhatsApp (dengan kode 62, contoh: 6281234567890)" },
      defaultMessage: { type: "text", label: "Pesan Pembuka Otomatis" },
      tooltipText: { type: "text", label: "Label Balon Hover" },
    },
    defaultProps: {
      phoneNumber: "6281234567890",
      defaultMessage: "Halo SmileCare Dental Center, saya ingin reservasi jadwal konsultasi / info perawatan gigi.",
      tooltipText: "Chat Dokter & Reservasi",
    },
    render: function SmilecareFloatingWhatsAppRender({
      phoneNumber,
      defaultMessage,
      tooltipText,
    }: Partial<SmilecareFloatingWhatsAppProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const { socialWhatsapp } = useSiteSocial();
      const waUrl = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: phoneNumber,
        fallbackPhone: "6281234567890",
        prefillText: defaultMessage || "Halo SmileCare Dental",
      });

      return (
        <aside aria-label="WhatsApp Floating Action" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
          {tooltipText && (
            <div className="hidden sm:block bg-white text-slate-800 px-3.5 py-1.5 rounded-full shadow-lg text-xs font-bold border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {tooltipText}
            </div>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp Klinik SmileCare"
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              width: "3.5rem",
              height: "3.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageCircle className="w-7 h-7 fill-white text-white" />
          </a>
        </aside>
      );
    },
  },
};
