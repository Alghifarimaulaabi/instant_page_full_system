"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { MapPin, Clock, Phone } from "lucide-react";

// ==========================================================================
// Lumiere_Reservation — reservation band: gold-framed card with contact info
// (address / hours / phone) and dual CTA (booking modal + WhatsApp).
// ==========================================================================

export type LumiereReservationProps = {
  eyebrow: string;
  heading: string;
  description: string;
  addressLabel: string;
  address: string;
  hoursLabel: string;
  hours: string;
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappLabel: string;
  whatsappHref: string;
};

export const reservationComponents: Config["components"] = {
  Lumiere_Reservation: {
    label: "☕ Reservasi & Kontak (Lumière)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      heading: { type: "text", label: "Judul Section" },
      description: { type: "textarea", label: "Deskripsi" },
      addressLabel: { type: "text", label: "Label Alamat" },
      address: { type: "textarea", label: "Alamat (dukung baris baru)" },
      hoursLabel: { type: "text", label: "Label Jam Buka" },
      hours: { type: "textarea", label: "Jam Buka (dukung baris baru)" },
      phoneLabel: { type: "text", label: "Label Telepon" },
      phone: { type: "text", label: "Nomor Telepon (tampilan)" },
      phoneHref: { type: "text", label: "Link Telepon (tel:)" },
      ctaLabel: { type: "text", label: "Label Tombol Reservasi" },
      ctaHref: { type: "text", label: "Link Tombol Reservasi" },
      whatsappLabel: { type: "text", label: "Label Tombol WhatsApp" },
      whatsappHref: { type: "text", label: "Link WhatsApp (wa.me)" },
    },
    defaultProps: {
      eyebrow: "RESERVATION",
      heading: "Reserve Your Table",
      description:
        "Amankan meja favorit Anda untuk brunch, dinner, atau momen spesial. Reservasi instan via WhatsApp atau form booking online.",
      addressLabel: "LOCATION",
      address: "Jl. Kemang Raya No. 27\nJakarta Selatan 12730",
      hoursLabel: "OPENING HOURS",
      hours: "Senin – Jumat: 08.00 – 22.00\nSabtu – Minggu: 07.00 – 23.00",
      phoneLabel: "RESERVATION LINE",
      phone: "+62 812-8899-2145",
      phoneHref: "tel:+6281288992145",
      ctaLabel: "RESERVE A TABLE",
      ctaHref: "#book",
      whatsappLabel: "CHAT WHATSAPP",
      whatsappHref: "https://wa.me/6281288992145?text=Halo%20Lumi%C3%A8re%2C%20saya%20ingin%20reservasi%20meja.",
    },
    render: function LumiereReservationRender({
      eyebrow = "",
      heading = "",
      description = "",
      addressLabel = "",
      address = "",
      hoursLabel = "",
      hours = "",
      phoneLabel = "",
      phone = "",
      phoneHref = "",
      ctaLabel = "",
      ctaHref = "",
      whatsappLabel = "",
      whatsappHref = "",
      puck,
      id,
    }: Partial<LumiereReservationProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const resolvedWhatsappHref = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propHref: whatsappHref,
        fallbackPhone: "6281288992145",
      });

      const renderMultiline = (text: string) =>
        (text || "").split("\n").map((line, li, arr) => (
          <React.Fragment key={li}>
            {line}
            {li < arr.length - 1 && <br />}
          </React.Fragment>
        ));

      const infoItems = [
        {
          icon: <MapPin className="w-4 h-4" />,
          label: addressLabel,
          value: address,
          prop: "address",
          href: "",
        },
        {
          icon: <Clock className="w-4 h-4" />,
          label: hoursLabel,
          value: hours,
          prop: "hours",
          href: "",
        },
        {
          icon: <Phone className="w-4 h-4" />,
          label: phoneLabel,
          value: phone,
          prop: "phone",
          href: phoneHref || "tel:+6281288992145",
        },
      ];

      return (
        <section
          id="reservation"
          className="lm-section lm-reservation"
          style={{
            padding: "6.5rem 0",
            backgroundColor: "var(--lm-bg, #0B1424)",
          }}
        >
          <div
            className="lm-container"
            style={{
              maxWidth: "1080px",
              margin: "0 auto",
              padding: "0 2rem",
            }}
          >
            <div
              className="lm-reservation-card"
              style={{
                position: "relative",
                backgroundColor: "var(--lm-surface, #101B2D)",
                border: "1px solid var(--lm-border, rgba(242,235,221,0.14))",
                borderRadius: "22px",
                padding: "clamp(2.2rem, 5vw, 3.8rem)",
                textAlign: "center",
                overflow: "hidden",
              }}
            >
              {/* Gold top accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "72px",
                  height: "3px",
                  backgroundColor: "var(--lm-gold, #C9A876)",
                  borderRadius: "0 0 4px 4px",
                }}
              />

              <p
                className="lm-eyebrow"
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.38em",
                  textTransform: "uppercase",
                  color: "var(--lm-gold, #C9A876)",
                  margin: "0 0 1.1rem",
                }}
              >
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </p>

              <h2
                className="lm-section-title"
                style={{
                  fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                  fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: "var(--lm-cream, #F2EBDD)",
                  margin: "0 0 1rem",
                }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>

              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.8,
                  color: "var(--lm-cream-muted)",
                  maxWidth: "560px",
                  margin: "0 auto 2.6rem",
                }}
              >
                <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
              </p>

              {/* Info grid */}
              <div
                className="lm-reservation-info-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1.6rem",
                  marginBottom: "2.8rem",
                  textAlign: "left",
                }}
              >
                {infoItems.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "0.9rem",
                      alignItems: "flex-start",
                      backgroundColor: "var(--lm-card, #142238)",
                      border: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                      borderRadius: "14px",
                      padding: "1.2rem 1.3rem",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "var(--lm-gold-12",
                        color: "var(--lm-gold, #C9A876)",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.6rem",
                          fontWeight: 600,
                          letterSpacing: "0.24em",
                          textTransform: "uppercase",
                          color: "var(--lm-gold, #C9A876)",
                          marginBottom: "0.4rem",
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontSize: "0.86rem",
                          lineHeight: 1.6,
                          color: "var(--lm-cream, #F2EBDD)",
                        }}
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            style={{
                              color: "var(--lm-cream, #F2EBDD)",
                              textDecoration: "none",
                            }}
                          >
                            {renderMultiline(item.value)}
                          </a>
                        ) : (
                          renderMultiline(item.value)
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div
                className="lm-reservation-cta"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1.2rem",
                  flexWrap: "wrap",
                }}
              >
                <a
                  href={ctaHref || "#book"}
                  className="lm-btn-gold open-booking-modal"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0.95rem 2.1rem",
                    borderRadius: "999px",
                    backgroundColor: "var(--lm-gold, #C9A876)",
                    color: "var(--lm-bg, #0B1424)",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    boxShadow: "0 8px 24px rgba(201, 168, 118, 0.22)",
                  }}
                >
                  <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                </a>

                <a
                  href={resolvedWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lm-btn-outline"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.95rem 1.9rem",
                    borderRadius: "999px",
                    border: "1px solid var(--lm-border-strong, rgba(242,235,221,0.4))",
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--lm-cream, #F2EBDD)",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <InlineText id={componentId} propName="whatsappLabel" value={whatsappLabel} tag="span" />
                </a>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};