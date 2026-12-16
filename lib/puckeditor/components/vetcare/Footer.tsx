"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
  isExternalHttpUrl,
  resolveInstagramHref,
} from "@/lib/social-links";

type LinkItem = { label: string; href: string };
type ServiceItem = { label: string };
type FeatureItem = { label: string };

export type FooterBarProps = {
  logoText: string;
  aboutText: string;
  facebookHref: string;
  instagramHref: string;
  youtubeHref: string;
  linkedinHref: string;
  quickLinks: LinkItem[];
  services: ServiceItem[];
  address: string;
  phone: string;
  email: string;
  hours: string;
  sideImageUrl: string;
  features: FeatureItem[];
  copyrightText: string;
};

export const footerComponents: Config["components"] = {
  FooterBar: {
    label: "Footer (5 Columns + Feature Bar)",
    fields: {
      logoText: { type: "text", label: "Logo Text" },
      aboutText: { type: "textarea", label: "About Text" },
      facebookHref: { type: "text", label: "Facebook Link" },
      instagramHref: { type: "text", label: "Instagram Link" },
      youtubeHref: { type: "text", label: "YouTube Link" },
      linkedinHref: { type: "text", label: "LinkedIn Link" },
      quickLinks: {
        type: "array",
        label: "Quick Links",
        arrayFields: { label: { type: "text", label: "Label" }, href: { type: "text", label: "Link" } },
        getItemSummary: (item: LinkItem) => item.label || "Link",
        defaultItemProps: { label: "Home", href: "#home" },
        max: 8,
      },
      services: {
        type: "array",
        label: "Services List",
        arrayFields: { label: { type: "text", label: "Service" } },
        getItemSummary: (item: ServiceItem) => item.label || "Service",
        defaultItemProps: { label: "General Checkup" },
        max: 8,
      },
      address: { type: "textarea", label: "Address" },
      phone: { type: "text", label: "Phone" },
      email: { type: "text", label: "Email" },
      hours: { type: "textarea", label: "Operating Hours" },
      sideImageUrl: imageField("Foto Kolom Kanan Footer"),
      features: {
        type: "array",
        label: "Bottom Feature Items",
        arrayFields: { label: { type: "text", label: "Label" } },
        getItemSummary: (item: FeatureItem) => item.label || "Feature",
        defaultItemProps: { label: "Experienced Veterinarians" },
        max: 6,
      },
      copyrightText: { type: "text", label: "Copyright Text" },
    },
    defaultProps: {
      logoText: "VetCare",
      aboutText:
        "We are committed to providing compassionate care and advanced veterinary services for your beloved pets.",
      facebookHref: "#",
      instagramHref: "#",
      youtubeHref: "#",
      linkedinHref: "#",
      quickLinks: [
        { label: "Home", href: "#home" },
        { label: "About Us", href: "#about" },
        { label: "Gallery", href: "#gallery" },
        { label: "Services", href: "#service" },
        { label: "Contact Us", href: "#contact" },
      ],
      services: [
        { label: "General Checkup" },
        { label: "Vaccination" },
        { label: "Dental Care" },
        { label: "Surgery" },
        { label: "Pet Grooming" },
        { label: "Laboratory" },
      ],
      address: "123 Pet Avenue, Jakarta, Indonesia",
      phone: "+62 812 3456 7890",
      email: "info@vetcare.com",
      hours: "Mon - Sat: 09.00 - 18.00, Sunday: Closed",
      sideImageUrl: "/assets/banner_golden.jpg",
      features: [
        { label: "Experienced Veterinarians" },
        { label: "Advanced Facilities" },
        { label: "Compassionate Care" },
        { label: "Personalized Treatment" },
        { label: "Continuity of Care" },
      ],
      copyrightText: "© 2026 VetCare. All Rights Reserved.",
    },
    render: function VetcareFooterRender({
      logoText = "",
      aboutText = "",
      facebookHref = "",
      instagramHref = "",
      youtubeHref = "",
      linkedinHref = "",
      quickLinks = [],
      services = [],
      address = "",
      phone = "",
      email = "",
      hours = "",
      sideImageUrl = "",
      features = [],
      copyrightText = "",
      puck,
      id,
    }: Partial<FooterBarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const resolvedInstagramHref = resolveInstagramHref({
        siteInstagram: socialInstagram,
        propHref: instagramHref,
        fallbackHref: "#",
      });
      const isIgExternal = isExternalHttpUrl(resolvedInstagramHref);
      const waHref = buildWhatsAppUrl(socialWhatsapp);
      const displayPhone = waHref ? formatWhatsAppDisplay(socialWhatsapp) : phone;
      return (
        <footer className="main-footer" id="contact">
          <div className="footer-top container">
            <div className="footer-col col-brand">
              <div className="footer-logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                  <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                  <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                  <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                </svg>
                <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
              </div>
              <InlineText id={componentId} propName="aboutText" value={aboutText} tag="p" className="footer-about-text" multiline />
              <div className="social-links">
                <a href={facebookHref} className="social-circle" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={resolvedInstagramHref}
                  target={isIgExternal ? "_blank" : undefined}
                  rel={isIgExternal ? "noopener noreferrer" : undefined}
                  className="social-circle"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="WhatsApp"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.49 1.337 5.011L2 22l5.092-1.335a9.97 9.97 0 0 0 4.939 1.307h.004c5.524 0 10.017-4.494 10.017-10.019C22.052 6.494 17.556 2 12.031 2Zm5.833 14.23c-.246.693-1.43 1.326-1.99 1.409-.506.075-1.148.107-1.855-.118-.429-.136-.979-.318-1.685-.622-2.963-1.279-4.897-4.262-5.045-4.459-.147-.197-1.204-1.601-1.204-3.054 0-1.454.763-2.169 1.033-2.464.27-.295.59-.369.786-.369.196 0 .393.002.565.011.181.009.424-.069.664.508.246.591.836 2.044.91 2.192.074.148.123.32.025.517-.098.197-.148.32-.295.492-.148.172-.31.384-.443.516-.148.148-.301.309-.13.604.172.295.764 1.261 1.64 2.043 1.127 1.005 2.078 1.317 2.373 1.464.295.148.467.123.639-.074.172-.197.737-.861.934-1.156.197-.295.394-.246.664-.148.271.098 1.722.812 2.017.96.295.147.492.221.566.344.073.123.073.713-.173 1.406Z" />
                    </svg>
                  </a>
                )}
                <a href={youtubeHref} className="social-circle" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
                <a href={linkedinHref} className="social-circle" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((l, i) => (
                  <li key={i}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Our Services</h4>
              <ul className="footer-services">
                {services.map((s, i) => (
                  <li key={i}>
                    <svg className="service-paw" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                      <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                      <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                    </svg>
                    <span>{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-heading">Contact Us</h4>
              <ul className="footer-contact-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{address}</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {displayPhone}
                    </a>
                  ) : (
                    <span>{phone}</span>
                  )}
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>{email}</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{hours}</span>
                </li>
              </ul>
            </div>

            <div className="footer-col col-image">
              <div className="footer-img-card">
                <InlineImage
                  id={componentId}
                  propName="sideImageUrl"
                  src={sideImageUrl}
                  alt="VetCare"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          <div className="footer-features-bar container">
            {features.map((f, i) => (
              <div className="feature-item" key={i}>
                <div className="feature-icon-circle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--theme-primary, var(--primary-orange, #E5983B))" strokeWidth="2">
                    <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                    <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                    <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                  </svg>
                </div>
                <span>{f.label}</span>
              </div>
            ))}
          </div>

          <div className="footer-copyright">
            <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="p" multiline />
          </div>
        </footer>
      );
    },
  },
};
