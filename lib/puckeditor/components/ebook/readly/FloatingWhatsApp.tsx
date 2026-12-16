"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";

export type ReadlyFloatingWhatsAppProps = {
  phoneNumber: string;
  defaultMessage: string;
  tooltipText: string;
};

export const floatingWhatsAppComponents: Config["components"] = {
  Readly_FloatingWhatsApp: {
    label: "📖 Floating WhatsApp (Readly)",
    fields: {
      phoneNumber: { type: "text", label: "Nomor WhatsApp (format: 628xxxxxxxxxx)" },
      defaultMessage: { type: "textarea", label: "Pesan Default Chat" },
      tooltipText: { type: "text", label: "Teks Tombol / Tooltip" },
    },
    defaultProps: {
      phoneNumber: "6281234567890",
      defaultMessage: "Halo Readly Books, saya ingin tanya seputar materi Ebook Mindset Produktif.",
      tooltipText: "Tanya seputar ebook ini?",
    },
    render: function ReadlyFloatingWhatsAppRender({ phoneNumber, defaultMessage, tooltipText }: Partial<ReadlyFloatingWhatsAppProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const { socialWhatsapp } = useSiteSocial();
      const waUrl = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: phoneNumber,
        fallbackPhone: "6281234567890",
        prefillText:
          defaultMessage || "Halo Readly Books, saya ingin tanya seputar materi Ebook.",
      });

      return (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Readly Books"
          className="rd-floating-wa"
          style={{
            position: "fixed",
            bottom: "1.5rem",
            right: "1.5rem",
            zIndex: 90,
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            backgroundColor: "#25D366",
            color: "#ffffff",
            padding: "0.75rem 1.15rem",
            borderRadius: "999px",
            boxShadow: "0 10px 25px rgba(37, 211, 102, 0.35)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 600,
            transition: "all 0.3s ease",
          }}
        >
          {/* WhatsApp Icon */}
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span className="hidden sm:inline">{tooltipText || "Tanya via WhatsApp"}</span>
        </a>
      );
    },
  },
};
