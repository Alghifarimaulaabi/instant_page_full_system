"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useEditorContext } from "@/lib/puckeditor/EditorContext";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  formatWhatsAppDisplay,
  isExternalHttpUrl,
  normalizeWhatsAppDigits,
  resolveInstagramHref,
  resolveWhatsAppHref,
} from "@/lib/social-links";
import { Video, Mail, Phone, Camera, Briefcase, Play } from "lucide-react";

export type WebitalkFooterProps = {
  logoText: string;
  logoHighlight: string;
  tagline: string;
  supportEmail: string;
  whatsappNumber: string;
  copyrightText: string;
};

export const footerComponents: Config["components"] = {
  Webitalk_Footer: {
    label: "🎓 Footer & Hak Cipta (WebiTalk)",
    fields: {
      logoText: { type: "text", label: "Nama Brand Utama" },
      logoHighlight: { type: "text", label: "Teks Aksen Brand" },
      tagline: { type: "textarea", label: "Tagline / Deskripsi Singkat" },
      supportEmail: { type: "text", label: "Email Bantuan" },
      whatsappNumber: { type: "text", label: "Nomor WhatsApp CS" },
      copyrightText: { type: "text", label: "Teks Copyright" },
    },
    defaultProps: {
      logoText: "Webi",
      logoHighlight: "Talk",
      tagline:
        "Platform live masterclass & webinar interaktif terdepan untuk pengembangan skill profesional bernilai tinggi.",
      supportEmail: "support@webitalk.id",
      whatsappNumber: "+62 812-3456-7890",
      copyrightText: "© 2026 WebiTalk Academy. Hak cipta dilindungi undang-undang.",
    },
    render: function WebitalkFooterRender({
      logoText = "Webi",
      logoHighlight = "Talk",
      tagline = "Platform live masterclass & webinar...",
      supportEmail = "support@webitalk.id",
      whatsappNumber = "+62 812-3456-7890",
      copyrightText = "© 2026 WebiTalk Academy...",
      puck,
      id,
    }: Partial<WebitalkFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { isEditing } = useEditorContext();
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const igHref = resolveInstagramHref({
        siteInstagram: socialInstagram,
        fallbackHref: "#",
      });
      const isIgExternal = isExternalHttpUrl(igHref);
      const waHref = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
      });
      const hasSiteWa = Boolean(normalizeWhatsAppDigits(socialWhatsapp));

      return (
        <footer className="bg-[#07132C] text-slate-300 pt-16 pb-12 border-t border-slate-800 select-none">
          <div className="wb-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
              {/* Brand Col */}
              <div className="md:col-span-5 space-y-4">
                <a href="#home" className="flex items-center gap-2.5 no-underline">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md"
                    style={{
                      background: "linear-gradient(135deg, var(--wb-electric, #1060FD) 0%, var(--wb-cyan, #38BDF8) 100%)",
                      color: "#FFFFFF",
                    }}
                  >
                    <Video className="w-5 h-5 fill-white/20 stroke-[2.2]" />
                  </div>
                  <div className="flex items-center text-2xl font-extrabold tracking-tight text-white">
                    <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
                    <span className="wb-cyan-text">
                      <InlineText id={componentId} propName="logoHighlight" value={logoHighlight} tag="span" />
                    </span>
                  </div>
                </a>

                <p className="text-sm text-slate-400 leading-relaxed max-w-sm font-normal">
                  <InlineText id={componentId} propName="tagline" value={tagline} tag="span" />
                </p>

                {/* Social icons */}
                <div className="flex items-center gap-3 pt-2 text-slate-400">
                  <a
                    href={igHref}
                    target={isIgExternal ? "_blank" : undefined}
                    rel={isIgExternal ? "noopener noreferrer" : undefined}
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                    <Briefcase className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                    <Play className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">Navigasi Cepat</h4>
                <ul className="space-y-2 text-sm text-slate-400 font-medium">
                  <li><a href="#about" className="hover:text-cyan-300 transition-colors">Tentang Webinar</a></li>
                  <li><a href="#syllabus" className="hover:text-cyan-300 transition-colors">Silabus Materi</a></li>
                  <li><a href="#speakers" className="hover:text-cyan-300 transition-colors">Profil Pembicara</a></li>
                  <li><a href="#agenda" className="hover:text-cyan-300 transition-colors">Jadwal Rundown</a></li>
                  <li><a href="#benefits" className="hover:text-cyan-300 transition-colors">Fasilitas & Benefit</a></li>
                </ul>
              </div>

              {/* Contact Col */}
              <div className="md:col-span-4 space-y-3">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">Bantuan & Layanan</h4>
                <div className="space-y-2.5 text-sm text-slate-400 font-medium">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span><InlineText id={componentId} propName="supportEmail" value={supportEmail} tag="span" /></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-300 transition-colors"
                    >
                      {!isEditing && hasSiteWa ? (
                        <span>{formatWhatsAppDisplay(socialWhatsapp)}</span>
                      ) : (
                        <InlineText id={componentId} propName="whatsappNumber" value={whatsappNumber} tag="span" />
                      )}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-8 text-center text-xs text-slate-500 font-medium">
              <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />
            </div>
          </div>
        </footer>
      );
    },
  },
};
