"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  buildInstagramUrl,
  buildWhatsAppUrl,
  cleanInstagramUsername,
} from "@/lib/social-links";
import { BookOpen } from "lucide-react";

export type ReadlyFooterProps = {
  brandName: string;
  brandTagline: string;
  copyrightText: string;
  supportEmail: string;
};

export const footerComponents: Config["components"] = {
  Readly_Footer: {
    label: "📖 Footer & Hak Cipta (Readly)",
    fields: {
      brandName: { type: "text", label: "Nama Brand" },
      brandTagline: { type: "textarea", label: "Tagline / Misi Brand" },
      copyrightText: { type: "text", label: "Teks Copyright" },
      supportEmail: { type: "text", label: "Email Dukungan" },
    },
    defaultProps: {
      brandName: "Readly Books",
      brandTagline:
        "Menerbitkan literatur dan panduan digital praktis untuk membantu profesional hidup lebih produktif, sadar, dan bermakna.",
      copyrightText: "© 2026 Readly Books. Hak cipta dilindungi undang-undang.",
      supportEmail: "halo@readlybooks.id",
    },
    render: function ReadlyFooterRender({
      brandName = "Readly Books",
      brandTagline = "Menerbitkan literatur dan panduan digital praktis.",
      copyrightText = "© 2026 Readly Books. Hak cipta dilindungi undang-undang.",
      supportEmail = "halo@readlybooks.id",
      puck,
      id,
    }: Partial<ReadlyFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const waUrl = buildWhatsAppUrl(socialWhatsapp);
      const igUrl = buildInstagramUrl(socialInstagram);
      const igHandle = cleanInstagramUsername(socialInstagram);

      return (
        <footer className="bg-slate-900 text-slate-400 py-14 border-t border-slate-800">
          <div className="rd-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
              {/* Brand Column */}
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-2.5 text-white">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                    <BookOpen className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <span className="text-xl font-extrabold tracking-tight text-white">
                    <InlineText id={componentId} propName="brandName" value={brandName} tag="span" />
                  </span>
                </div>
                <p className="text-sm text-slate-400 max-w-sm leading-relaxed font-normal">
                  <InlineText id={componentId} propName="brandTagline" value={brandTagline} tag="span" />
                </p>
              </div>

              {/* Quick Links */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigasi Halaman</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#home" className="hover:text-white transition-colors">
                      Beranda
                    </a>
                  </li>
                  <li>
                    <a href="#whats-inside" className="hover:text-white transition-colors">
                      Daftar Isi Bab
                    </a>
                  </li>
                  <li>
                    <a href="#preview" className="hover:text-white transition-colors">
                      Preview Halaman
                    </a>
                  </li>
                  <li>
                    <a href="#author" className="hover:text-white transition-colors">
                      Profil Penulis
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-white transition-colors">
                      Harga & Penawaran
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact & Support */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Bantuan & Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#faq" className="hover:text-white transition-colors">
                      FAQ Pertanyaan
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${supportEmail}`} className="hover:text-white transition-colors">
                      <InlineText id={componentId} propName="supportEmail" value={supportEmail} tag="span" />
                    </a>
                  </li>
                  {waUrl && (
                    <li>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-emerald-400 transition-colors"
                      >
                        WhatsApp Support
                      </a>
                    </li>
                  )}
                  {igUrl && (
                    <li>
                      <a
                        href={igUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-pink-400 transition-colors"
                      >
                        Instagram @{igHandle}
                      </a>
                    </li>
                  )}
                  <li className="pt-2 text-xs text-slate-500">
                    Format resmi PDF & ePub untuk semua perangkat.
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright bottom */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <div>
                <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />
              </div>
              <div className="flex items-center gap-1">
                <span>Didesain dengan fokus pada kenyamanan membaca</span>
              </div>
            </div>
          </div>
        </footer>
      );
    },
  },
};
