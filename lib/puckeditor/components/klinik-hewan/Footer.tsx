"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
  isExternalHttpUrl,
} from "@/lib/social-links";

// ==========================================================================
// FooterBar — logo + a repeatable grid of info items (address, hours,
// email, phone — each with an icon type and text).
// ==========================================================================

type FooterInfoItem = {
  icon: "address" | "hours" | "email" | "phone";
  label: string;
  value: string;
  href: string;
};

export type FooterBarProps = {
  logoTextDark: string;
  logoTextHighlight: string;
  infoItems: FooterInfoItem[];
};

const icons: Record<FooterInfoItem["icon"], React.ReactNode> = {
  address: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  ),
  hours: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  ),
};

export const footerComponents: Config["components"] = {
  FooterBar: {
    label: "Footer",
    fields: {
      logoTextDark: { type: "text", label: "Logo Text (dark part)" },
      logoTextHighlight: { type: "text", label: "Logo Text (highlight part)" },
      infoItems: {
        type: "array",
        label: "Info Items",
        arrayFields: {
          icon: {
            type: "select",
            label: "Icon",
            options: [
              { label: "Address (pin)", value: "address" },
              { label: "Hours (clock)", value: "hours" },
              { label: "Email (envelope)", value: "email" },
              { label: "Phone", value: "phone" },
            ],
          },
          label: { type: "text", label: "Label (e.g. 'Mon to Sun:')" },
          value: { type: "textarea", label: "Value (supports line breaks)" },
          href: { type: "text", label: "Link (mailto:/tel:, optional)" },
        },
        getItemSummary: (item: FooterInfoItem) => item.label || "Info Item",
        defaultItemProps: { icon: "address", label: "", value: "", href: "" },
        max: 6,
      },
    },
    defaultProps: {
      logoTextDark: "Pet",
      logoTextHighlight: "Care",
      infoItems: [
        { icon: "address", label: "", value: "1234 Paw Lane,\nBarkTown Ca, 90123", href: "" },
        { icon: "hours", label: "Mon to Sun:", value: "05:00 AM - 09:00 PM", href: "" },
        { icon: "email", label: "Email:", value: "info@petcare.com", href: "mailto:info@petcare.com" },
        { icon: "phone", label: "Call Us:", value: "+62 3213 2313 09", href: "tel:+623213231309" },
      ],
    },
    render: function FooterBarRender({ logoTextDark = "", logoTextHighlight = "", infoItems = [], puck, id }: Partial<FooterBarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const waHref = buildWhatsAppUrl(socialWhatsapp);
      return (
        <footer className="footer-bar" id="footer">
          <div className="footer-container">
            <div className="footer-logo-col">
              <a href="#" className="logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="12" cy="17" rx="5.5" ry="4.5" />
                  <ellipse cx="5.2" cy="10.5" rx="2.1" ry="2.7" transform="rotate(-25 5.2 10.5)" />
                  <ellipse cx="9.7" cy="6.3" rx="2.1" ry="2.8" transform="rotate(-8 9.7 6.3)" />
                  <ellipse cx="14.3" cy="6.3" rx="2.1" ry="2.8" transform="rotate(8 14.3 6.3)" />
                  <ellipse cx="18.8" cy="10.5" rx="2.1" ry="2.7" transform="rotate(25 18.8 10.5)" />
                </svg>
                <span className="logo-text">
                  <InlineText id={componentId} propName="logoTextDark" value={logoTextDark} tag="span" />
                  <InlineText id={componentId} propName="logoTextHighlight" value={logoTextHighlight} tag="span" className="logo-highlight" />
                </span>
              </a>
            </div>

            <div className="footer-info-grid">
              {infoItems.map((item, i) => {
                const isPhoneWaOverride = item.icon === "phone" && Boolean(waHref);
                const resolvedValue = isPhoneWaOverride
                  ? formatWhatsAppDisplay(socialWhatsapp)
                  : item.value || "";
                const resolvedHref = isPhoneWaOverride ? waHref : item.href;
                const isExternal = isExternalHttpUrl(resolvedHref);

                const valueNode = resolvedValue.split("\n").map((line, li, arr) => (
                  <React.Fragment key={li}>
                    {line}
                    {li < arr.length - 1 && <br />}
                  </React.Fragment>
                ));
                const content = (
                  <p>
                    {item.label && <strong>{item.label}</strong>}
                    {item.label && <br />}
                    {resolvedHref ? (
                      <a
                        href={resolvedHref}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                      >
                        {valueNode}
                      </a>
                    ) : (
                      valueNode
                    )}
                  </p>
                );
                return (
                  <div className="info-item" key={i}>
                    <div className="info-icon">{icons[item.icon]}</div>
                    <div className="info-text">{content}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </footer>
      );
    },
  },
};

