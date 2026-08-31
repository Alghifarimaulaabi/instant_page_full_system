// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { MessageCircle } from "lucide-react";

export type SmilecareFloatingWhatsAppProps = {
  phoneNumber: string;
  defaultMessage: string;
  tooltipText: string;
};

export const floatingWhatsAppComponents: Config["components"] = {
  Smilecare_FloatingWhatsApp: {
    label: "🦷 Floating WhatsApp (SmileCare)",
    fields: {
      phoneNumber: { type: "text", label: "Nomor WhatsApp (dengan kode negara, misal: 6281234567890)" },
      defaultMessage: { type: "text", label: "Pesan Awal WhatsApp" },
      tooltipText: { type: "text", label: "Tooltip / Label Balon" },
    },
    defaultProps: {
      phoneNumber: "6281234567890",
      defaultMessage: "Halo SmileCare Dental Clinic, saya ingin konsultasi dan reservasi jadwal dokter gigi.",
      tooltipText: "Chat Dokter Kami",
    },
    render: ({
      phoneNumber,
      defaultMessage,
      tooltipText,
    }: any) => {
      const cleanPhone = (phoneNumber || "6281234567890").replace(/\D/g, "");
      const encodedMsg = encodeURIComponent(defaultMessage || "Halo SmileCare");
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;

      return (
        <aside aria-label="WhatsApp Floating Action" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
          {tooltipText && (
            <div className="hidden sm:block bg-white text-[#0b1c30] px-3.5 py-1.5 rounded-full shadow-lg text-xs font-bold border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {tooltipText}
            </div>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Chat"
            className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 animate-pulse"
          >
            <MessageCircle className="w-7 h-7 fill-white text-white" />
          </a>
        </aside>
      );
    },
  },
};
