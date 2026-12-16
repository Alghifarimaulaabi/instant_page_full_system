"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { buildWhatsAppUrl, resolveInstagramHref } from "@/lib/social-links";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.49 1.337 5.011L2 22l5.092-1.335a9.97 9.97 0 0 0 4.939 1.307h.004c5.524 0 10.017-4.494 10.017-10.019C22.052 6.494 17.556 2 12.031 2Zm5.833 14.23c-.246.693-1.43 1.326-1.99 1.409-.506.075-1.148.107-1.855-.118-.429-.136-.979-.318-1.685-.622-2.963-1.279-4.897-4.262-5.045-4.459-.147-.197-1.204-1.601-1.204-3.054 0-1.454.763-2.169 1.033-2.464.27-.295.59-.369.786-.369.196 0 .393.002.565.011.181.009.424-.069.664.508.246.591.836 2.044.91 2.192.074.148.123.32.025.517-.098.197-.148.32-.295.492-.148.172-.31.384-.443.516-.148.148-.301.309-.13.604.172.295.764 1.261 1.64 2.043 1.127 1.005 2.078 1.317 2.373 1.464.295.148.467.123.639-.074.172-.197.737-.861.934-1.156.197-.295.394-.246.664-.148.271.098 1.722.812 2.017.96.295.147.492.221.566.344.073.123.073.713-.173 1.406Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// ==========================================================================
// Lumiere_Footer — dark footer: brand + description + socials, quick links,
// contact info, and a bottom copyright bar.
// ==========================================================================

type FooterLink = {
  label: string;
  href: string;
};

export type LumiereFooterProps = {
  logoTitle: string;
  logoSubtitle: string;
  brandDescription: string;
  quickLinks: FooterLink[];
  addressLabel: string;
  address: string;
  contactLabel: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  instagramHref: string;
  facebookHref: string;
  twitterHref: string;
  copyrightText: string;
};

export const footerComponents: Config["components"] = {
  Lumiere_Footer: {
    label: "☕ Footer (Lumière)",
    fields: {
      logoTitle: { type: "text", label: "Nama Brand (Logo)" },
      logoSubtitle: { type: "text", label: "Sub-judul Brand" },
      brandDescription: { type: "textarea", label: "Deskripsi Brand" },
      quickLinks: {
        type: "array",
        label: "Link Cepat",
        arrayFields: {
          label: { type: "text", label: "Label" },
          href: { type: "text", label: "Link (contoh: #menu)" },
        },
        getItemSummary: (item: FooterLink) => item.label || "Link",
        defaultItemProps: { label: "Menu Item", href: "#" },
        max: 8,
      },
      addressLabel: { type: "text", label: "Label Alamat" },
      address: { type: "textarea", label: "Alamat (dukung baris baru)" },
      contactLabel: { type: "text", label: "Label Kontak" },
      phone: { type: "text", label: "Nomor Telepon" },
      phoneHref: { type: "text", label: "Link Telepon (tel:)" },
      email: { type: "text", label: "Email" },
      emailHref: { type: "text", label: "Link Email (mailto:)" },
      instagramHref: { type: "text", label: "Link Instagram" },
      facebookHref: { type: "text", label: "Link Facebook" },
      twitterHref: { type: "text", label: "Link Twitter / X" },
      copyrightText: { type: "text", label: "Teks Copyright" },
    },
    defaultProps: {
      logoTitle: "LUMIÈRE",
      logoSubtitle: "CAFÉ & RESTO",
      brandDescription:
        "Artisan café & resto yang merayakan kopi single-origin, hidangan musiman, dan momen hangat bersama orang tersayang.",
      quickLinks: [
        { label: "Home", href: "#home" },
        { label: "Menu", href: "#menu" },
        { label: "Our Story", href: "#about" },
        { label: "Gallery", href: "#gallery" },
        { label: "Reservation", href: "#reservation" },
      ],
      addressLabel: "VISIT US",
      address: "Jl. Kemang Raya No. 27\nJakarta Selatan 12730",
      contactLabel: "GET IN TOUCH",
      phone: "+62 812-8899-2145",
      phoneHref: "tel:+6281288992145",
      email: "hello@lumierecafe.id",
      emailHref: "mailto:hello@lumierecafe.id",
      instagramHref: "https://instagram.com",
      facebookHref: "https://facebook.com",
      twitterHref: "https://twitter.com",
      copyrightText: "© 2026 Lumière Café & Resto. All rights reserved.",
    },
    render: function LumiereFooterRender({
      logoTitle = "",
      logoSubtitle = "",
      brandDescription = "",
      quickLinks = [],
      addressLabel = "",
      address = "",
      contactLabel = "",
      phone = "",
      phoneHref = "",
      email = "",
      emailHref = "",
      instagramHref = "",
      facebookHref = "",
      twitterHref = "",
      copyrightText = "",
      puck,
      id,
    }: Partial<LumiereFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const resolvedInstagramHref = resolveInstagramHref({
        siteInstagram: socialInstagram,
        propHref: instagramHref,
        fallbackHref: "https://instagram.com",
      });
      const resolvedWaHref = buildWhatsAppUrl(socialWhatsapp);

      const renderMultiline = (text: string) =>
        (text || "").split("\n").map((line, li, arr) => (
          <React.Fragment key={li}>
            {line}
            {li < arr.length - 1 && <br />}
          </React.Fragment>
        ));

      const socials = [
        ...(resolvedWaHref
          ? [{ icon: <WhatsAppIcon />, href: resolvedWaHref, label: "WhatsApp" }]
          : []),
        { icon: <InstagramIcon />, href: resolvedInstagramHref, label: "Instagram" },
        { icon: <FacebookIcon />, href: facebookHref, label: "Facebook" },
        { icon: <TwitterIcon />, href: twitterHref, label: "Twitter" },
      ].filter((s) => s.href);

      return (
        <footer
          id="footer"
          className="lm-footer"
          style={{
            backgroundColor: "#080F1B",
            borderTop: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
            paddingTop: "4.5rem",
          }}
        >
          <div
            className="lm-container"
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "0 2rem",
            }}
          >
            <div
              className="lm-footer-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 0.8fr 1fr",
                gap: "3rem",
                paddingBottom: "3rem",
              }}
            >
              {/* Brand column */}
              <div>
                <div style={{ display: "flex", flexDirection: "column", marginBottom: "1.2rem" }}>
                  <span
                    style={{
                      fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                      fontSize: "1.5rem",
                      fontWeight: 600,
                      letterSpacing: "0.16em",
                      color: "var(--lm-cream)",
                    }}
                  >
                    <InlineText id={componentId} propName="logoTitle" value={logoTitle} tag="span" />
                  </span>
                  <span
                    style={{
                      fontSize: "0.58rem",
                      fontWeight: 500,
                      letterSpacing: "0.46em",
                      color: "var(--lm-gold)",
                      marginTop: "3px",
                      textTransform: "uppercase",
                    }}
                  >
                    <InlineText id={componentId} propName="logoSubtitle" value={logoSubtitle} tag="span" />
                  </span>
                </div>

                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.8,
                    color: "var(--lm-cream-muted, var(--lm-cream-60)",
                    maxWidth: "320px",
                    margin: "0 0 1.6rem",
                  }}
                >
                  <InlineText id={componentId} propName="brandDescription" value={brandDescription} tag="span" multiline />
                </p>

                {/* Socials */}
                <div style={{ display: "flex", gap: "0.7rem" }}>
                  {socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "999px",
                        border: "1px solid var(--lm-border, var(--lm-cream-16)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--lm-cream-muted)",
                        textDecoration: "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div>
                <h4
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "var(--lm-gold)",
                    margin: "0 0 1.3rem",
                  }}
                >
                  EXPLORE
                </h4>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {quickLinks.map((link: FooterLink, i: number) => (
                    <li key={i}>
                      <a
                        href={link.href}
                        style={{
                          fontSize: "0.86rem",
                          color: "var(--lm-cream-muted, var(--lm-cream-60)",
                          textDecoration: "none",
                          transition: "color 0.25s ease",
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "var(--lm-gold)",
                    margin: "0 0 1.3rem",
                  }}
                >
                  <InlineText id={componentId} propName="contactLabel" value={contactLabel} tag="span" />
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                  <div>
                    <div
                      style={{
                        fontSize: "0.58rem",
                        fontWeight: 600,
                        letterSpacing: "0.24em",
                        textTransform: "uppercase",
                        color: "var(--lm-cream-muted, var(--lm-cream-50)",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <InlineText id={componentId} propName="addressLabel" value={addressLabel} tag="span" />
                    </div>
                    <div
                      style={{
                        fontSize: "0.86rem",
                        lineHeight: 1.65,
                        color: "var(--lm-cream)",
                      }}
                    >
                      {renderMultiline(address)}
                    </div>
                  </div>

                  <div>
                    <a
                      href={phoneHref || "#"}
                      style={{
                        fontSize: "0.86rem",
                        color: "var(--lm-cream)",
                        textDecoration: "none",
                        display: "block",
                        marginBottom: "0.35rem",
                      }}
                    >
                      {phone}
                    </a>
                    <a
                      href={emailHref || "#"}
                      style={{
                        fontSize: "0.86rem",
                        color: "var(--lm-cream)",
                        textDecoration: "none",
                        display: "block",
                      }}
                    >
                      {email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              style={{
                borderTop: "1px solid var(--lm-border, var(--lm-cream-08)",
                padding: "1.4rem 0 1.6rem",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "0.7rem",
                  letterSpacing: "0.12em",
                  color: "var(--lm-cream-muted, var(--lm-cream-45)",
                  margin: 0,
                }}
              >
                <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />
              </p>
            </div>
          </div>
        </footer>
      );
    },
  },
};