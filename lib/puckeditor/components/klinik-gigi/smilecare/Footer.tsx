"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { buildInstagramUrl, cleanInstagramUsername, resolveWhatsAppHref } from "@/lib/social-links";
import { MapPin, Clock, MessageSquare, Phone, Mail, ShieldCheck } from "lucide-react";

function InstagramIcon({
  className = "w-3.5 h-3.5",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type FooterLink = {
  label: string;
  href: string;
};

export type SmilecareFooterProps = {
  brandName: string;
  brandDescription: string;
  licenseText: string;
  copyrightText: string;
  address: string;
  operatingHours: string;
  quickLinks: FooterLink[];
  whatsappText: string;
  whatsappHref: string;
  phoneText: string;
  emailText: string;
};

export const footerComponents: Config["components"] = {
  Smilecare_Footer: {
    label: "🦷 Footer & Legal Info (SmileCare)",
    fields: {
      brandName: { type: "text", label: "Nama Brand / Klinik" },
      brandDescription: { type: "textarea", label: "Deskripsi Singkat Footer" },
      licenseText: { type: "text", label: "Info Izin Operasional / Akreditasi" },
      copyrightText: { type: "text", label: "Teks Hak Cipta (Copyright)" },
      address: { type: "text", label: "Alamat Klinik Lengkap" },
      operatingHours: { type: "textarea", label: "Jam Operasional Praktik" },
      quickLinks: {
        type: "array",
        label: "Tautan Cepat (Quick Links)",
        arrayFields: {
          label: { type: "text", label: "Label Link" },
          href: { type: "text", label: "URL Link" },
        },
        getItemSummary: (item: FooterLink) => item.label || "Link",
      },
      whatsappText: { type: "text", label: "Label WhatsApp Customer Care" },
      whatsappHref: { type: "text", label: "Link / Nomor WhatsApp" },
      phoneText: { type: "text", label: "Nomor Telepon Hotline" },
      emailText: { type: "text", label: "Alamat Email Klinik" },
    },
    defaultProps: {
      brandName: "SmileCare Dental & Aesthetic Center",
      brandDescription:
        "Pusat perawatan gigi spesialis, ortodonti, dan estetika senyum keluarga berstandar rumah sakit modern.",
      licenseText: "Izin Operasional Klinik Pratama No. 445/098/SIP-KL/2024 • Terakreditasi Kemenkes RI & PDGI",
      copyrightText: "© 2026 SmileCare Dental Clinic. Seluruh hak cipta dilindungi undang-undang.",
      address: "Jl. Senopati Raya No. 45, Kebayoran Baru, Jakarta Selatan 12190",
      operatingHours: "Senin - Jumat: 08:00 - 20:00 WIB\nSabtu - Minggu: 09:00 - 17:00 WIB",
      quickLinks: [
        { label: "Beranda", href: "#home" },
        { label: "Keunggulan & Teknologi", href: "#about" },
        { label: "Katalog Layanan & Biaya", href: "#services" },
        { label: "Profil Dokter Spesialis", href: "#doctors" },
        { label: "Fasilitas & Tur Klinik", href: "#gallery" },
        { label: "FAQ Pasien", href: "#faq" },
      ],
      whatsappText: "WhatsApp Reservasi & Konsultasi",
      whatsappHref: "https://wa.me/6281234567890",
      phoneText: "(021) 7280-9988",
      emailText: "care@smilecaredental.id",
    },
    render: function SmilecareFooterRender({
      brandName = "",
      brandDescription = "",
      licenseText = "",
      copyrightText = "",
      address = "",
      operatingHours = "",
      quickLinks = [],
      whatsappText = "",
      whatsappHref = "",
      phoneText = "",
      emailText = "",
      puck,
      id,
    }: Partial<SmilecareFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const resolvedWhatsappHref = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propHref: whatsappHref,
        fallbackPhone: "6281234567890",
      });
      const resolvedInstagramUrl = buildInstagramUrl(socialInstagram);
      const instagramHandle = cleanInstagramUsername(socialInstagram);

      return (
        <footer
          className="sc-footer pt-12 pb-8 border-t text-slate-400 text-xs"
          style={{
            backgroundColor: "var(--sc-footer-bg, #0f172a)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="sc-footer-grid pb-10 border-b border-slate-800">
              {/* Column 1: Brand Profile */}
              <div className="md:col-span-1 space-y-3.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: "var(--sc-primary, #00685f)" }}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2C8.5 2 6 4.5 6 8c0 3 1.5 6 2.5 9 .7 2.1 1.8 4 3.5 4s2.8-1.9 3.5-4c1-3 2.5-6 2.5-9 0-3.5-2.5-6-6-6z" />
                    </svg>
                  </div>
                  <span className="font-bold text-sm text-white">
                    <InlineText id={componentId} propName="brandName" value={brandName} tag="span" />
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed" style={{ margin: 0 }}>
                  <InlineText id={componentId} propName="brandDescription" value={brandDescription} tag="span" multiline />
                </p>
                <div className="pt-1 flex items-start gap-1.5 text-[10px] text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <InlineText id={componentId} propName="licenseText" value={licenseText} tag="span" />
                </div>
              </div>

              {/* Column 2: Clinic Location & Hours */}
              <div className="space-y-3">
                <h4
                  className="font-bold text-xs uppercase tracking-wider"
                  style={{ color: "#ffffff", fontWeight: 700, margin: "0 0 0.5rem 0" }}
                >
                  Lokasi & Jam Praktik
                </h4>
                <div className="space-y-2 text-slate-300 text-[11px]" style={{ color: "#cbd5e1" }}>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <InlineText id={componentId} propName="address" value={address} tag="span" style={{ color: "#cbd5e1" }} />
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <div className="whitespace-pre-line leading-relaxed text-slate-400" style={{ color: "#94a3b8" }}>
                      <InlineText id={componentId} propName="operatingHours" value={operatingHours} tag="span" multiline style={{ color: "#94a3b8" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Quick Navigation */}
              <div className="space-y-3">
                <h4
                  className="font-bold text-xs uppercase tracking-wider"
                  style={{ color: "#ffffff", fontWeight: 700, margin: "0 0 0.5rem 0" }}
                >
                  Navigasi Cepat
                </h4>
                <ul className="space-y-1.5 text-[11px] list-none p-0 m-0">
                  {quickLinks.map((link: FooterLink, idx: number) => (
                    <li key={idx}>
                      <a href={link.href} className="text-slate-400 hover:text-white transition-colors" style={{ textDecoration: "none", color: "#94a3b8" }}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Customer Care & Payment */}
              <div className="space-y-3">
                <h4
                  className="font-bold text-xs uppercase tracking-wider"
                  style={{ color: "#ffffff", fontWeight: 700, margin: "0 0 0.5rem 0" }}
                >
                  Hubungi Layanan Pasien
                </h4>
                <div className="space-y-2 text-[11px]">
                  <a
                    href={resolvedWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366]/20 text-[#25D366] font-semibold hover:bg-[#25D366]/30 transition"
                    style={{ textDecoration: "none", color: "#25D366" }}
                  >
                    <MessageSquare className="w-3.5 h-3.5" style={{ color: "#25D366" }} />
                    <InlineText id={componentId} propName="whatsappText" value={whatsappText} tag="span" style={{ color: "#25D366" }} />
                  </a>
                  {resolvedInstagramUrl && (
                    <div>
                      <a
                        href={resolvedInstagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-500/15 text-pink-300 font-semibold hover:bg-pink-500/25 transition"
                        style={{ textDecoration: "none", color: "#f9a8d4" }}
                      >
                        <InstagramIcon className="w-3.5 h-3.5" style={{ color: "#f472b6" }} />
                        <span>@{instagramHandle}</span>
                      </a>
                    </div>
                  )}
                  {phoneText && (
                    <div className="flex items-center gap-2 text-slate-400" style={{ color: "#94a3b8" }}>
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      <span>Telp: <InlineText id={componentId} propName="phoneText" value={phoneText} tag="span" style={{ color: "#94a3b8" }} /></span>
                    </div>
                  )}
                  {emailText && (
                    <div className="flex items-center gap-2 text-slate-400" style={{ color: "#94a3b8" }}>
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      <span>Email: <InlineText id={componentId} propName="emailText" value={emailText} tag="span" style={{ color: "#94a3b8" }} /></span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Copyright & Payment Partners */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
              <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="p" />
              <div className="flex items-center gap-2 font-medium text-[10px]">
                <span>Metode Pembayaran:</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">QRIS</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">BCA / Mandiri</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Cicilan 0%</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Asuransi</span>
              </div>
            </div>
          </div>
        </footer>
      );
    },
  },
};
