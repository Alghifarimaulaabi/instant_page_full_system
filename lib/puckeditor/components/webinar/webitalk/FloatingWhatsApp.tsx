"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { MessageCircle } from "lucide-react";

export type WebitalkFloatingWhatsAppProps = {
  phoneNumber: string;
  defaultMessage: string;
  badgeText: string;
};

export const floatingWhatsAppComponents: Config["components"] = {
  Webitalk_FloatingWhatsApp: {
    label: "🎓 Floating Tombol WhatsApp (WebiTalk)",
    fields: {
      phoneNumber: { type: "text", label: "Nomor WhatsApp (format: 628xxx)" },
      defaultMessage: { type: "textarea", label: "Pesan Awal WhatsApp" },
      badgeText: { type: "text", label: "Teks Label Tombol" },
    },
    defaultProps: {
      phoneNumber: "6281234567890",
      defaultMessage: "Halo Admin WebiTalk, saya ingin bertanya seputar pendaftaran webinar.",
      badgeText: "Tanya CS Webinar",
    },
    render: function WebitalkFloatingWhatsAppRender({
      phoneNumber = "6281234567890",
      defaultMessage = "Halo Admin WebiTalk...",
      badgeText = "Tanya CS Webinar",
      puck,
      id,
    }: Partial<WebitalkFloatingWhatsAppProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const waUrl = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: phoneNumber,
        fallbackPhone: "6281234567890",
        prefillText: defaultMessage,
      });

      return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 select-none group">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 text-white font-bold text-xs shadow-2xl hover:bg-emerald-500 hover:scale-105 transition-all duration-300 border-2 border-white/80"
          >
            <MessageCircle className="w-5 h-5 fill-white/20 stroke-[2.2]" />
            <span className="hidden sm:inline">
              <InlineText id={componentId} propName="badgeText" value={badgeText} tag="span" />
            </span>
          </a>
        </div>
      );
    },
  },
};
