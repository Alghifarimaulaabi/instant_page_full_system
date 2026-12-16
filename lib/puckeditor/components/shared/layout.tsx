"use client";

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
import { sanitizeHref, sanitizeInlineHtml } from "@/lib/puckeditor/sanitize";

export const layoutSections: Config["components"] = {
    Header: {
      label: "Header (Original)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        navLink1: { type: "text", label: "Nav 1 Label" },
        navLink1Href: { type: "text", label: "Nav 1 URL" },
        navLink2: { type: "text", label: "Nav 2 Label" },
        navLink2Href: { type: "text", label: "Nav 2 URL" },
        navLink3: { type: "text", label: "Nav 3 Label" },
        navLink3Href: { type: "text", label: "Nav 3 URL" },
        navLink4: { type: "text", label: "Nav 4 Label" },
        navLink4Href: { type: "text", label: "Nav 4 URL" },
        navLink5: { type: "text", label: "Nav 5 Label" },
        navLink5Href: { type: "text", label: "Nav 5 URL" },
        contactLabel: { type: "text", label: "Contact Button Text" },
        cartBadgeCount: { type: "text", label: "Cart Badge Count" },
      },
      defaultProps: {
        logoText: "VetPet",
        navLink1: "Home",
        navLink1Href: "#home",
        navLink2: "Shop",
        navLink2Href: "#services",
        navLink3: "Blog",
        navLink3Href: "#why-us",
        navLink4: "Service",
        navLink4Href: "#services",
        navLink5: "Pages",
        navLink5Href: "#doctors",
        contactLabel: "Contact Us",
        cartBadgeCount: "1",
      },
      render: ({
        logoText = "",
        navLink1 = "",
        navLink1Href = "",
        navLink2 = "",
        navLink2Href = "",
        navLink3 = "",
        navLink3Href = "",
        navLink4 = "",
        navLink4Href = "",
        navLink5 = "",
        navLink5Href = "",
        contactLabel = "",
        cartBadgeCount = "",
        puck,
        id,
      }: Partial<{
        logoText: string;
        navLink1: string;
        navLink1Href: string;
        navLink2: string;
        navLink2Href: string;
        navLink3: string;
        navLink3Href: string;
        navLink4: string;
        navLink4Href: string;
        navLink5: string;
        navLink5Href: string;
        contactLabel: string;
        cartBadgeCount: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <header className="header" id="header">
            <div className="container navbar">
              <a href="#" className="logo" id="site-logo">
                <div className="logo-paw">
                  <i className="fa-solid fa-paw" />
                </div>
                <span>
                  <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
                </span>
              </a>

              <ul className="nav-links" id="nav-menu">
                <li><a href={sanitizeHref(navLink1Href)} className="nav-link active"><InlineText id={componentId} propName="navLink1" value={navLink1} tag="span" /></a></li>
                <li><a href={sanitizeHref(navLink2Href)} className="nav-link"><InlineText id={componentId} propName="navLink2" value={navLink2} tag="span" /></a></li>
                <li><a href={sanitizeHref(navLink3Href)} className="nav-link"><InlineText id={componentId} propName="navLink3" value={navLink3} tag="span" /></a></li>
                <li><a href={sanitizeHref(navLink4Href)} className="nav-link"><InlineText id={componentId} propName="navLink4" value={navLink4} tag="span" /></a></li>
                <li><a href={sanitizeHref(navLink5Href)} className="nav-link"><InlineText id={componentId} propName="navLink5" value={navLink5} tag="span" /></a></li>
              </ul>

              <div className="nav-actions">
                <button className="btn btn-primary open-booking-modal" id="contact-btn">
                  <InlineText id={componentId} propName="contactLabel" value={contactLabel} tag="span" />
                </button>

                <button className="icon-btn" id="cart-btn" aria-label="Keranjang">
                  <i className="fa-solid fa-cart-shopping" />
                  <span className="cart-badge">
                    <InlineText id={componentId} propName="cartBadgeCount" value={cartBadgeCount} tag="span" />
                  </span>
                </button>

                <button className="icon-btn" id="search-btn" aria-label="Cari">
                  <i className="fa-solid fa-magnifying-glass" />
                </button>
              </div>
            </div>
          </header>
        );
      },
    },

    HeaderCentered: {
      label: "Header (Centered TopBar)",
      fields: {
        phoneText: { type: "text", label: "TopBar Phone" },
        hoursText: { type: "text", label: "TopBar Hours" },
        logoText: { type: "text", label: "Logo Text" },
        link1: { type: "text", label: "Left Link 1" },
        link2: { type: "text", label: "Left Link 2" },
        link3: { type: "text", label: "Right Link 1" },
        link4: { type: "text", label: "Right Link 2" },
        ctaText: { type: "text", label: "CTA Text" },
      },
      defaultProps: {
        phoneText: "+00 123 456 78 44",
        hoursText: "Mon-Sat: 8:00 AM - 9:00 PM",
        logoText: "VetPet Clinic",
        link1: "Home",
        link2: "Services",
        link3: "Doctors",
        link4: "Contact Us",
        ctaText: "Emergency Call",
      },
      render: ({ phoneText = "", hoursText = "", logoText = "", link1 = "", link2 = "", link3 = "", link4 = "", ctaText = "", puck, id }: Partial<{
        phoneText: string;
        hoursText: string;
        logoText: string;
        link1: string;
        link2: string;
        link3: string;
        link4: string;
        ctaText: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <header className="header-centered-wrapper">
            <div style={{ background: "var(--dark-brown)", color: "#fff", padding: "8px 0", fontSize: "0.85rem" }}>
              <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <i className="fa-solid fa-phone" style={{ marginRight: 6, color: "var(--primary-gold)" }} />
                  <InlineText id={componentId} propName="phoneText" value={phoneText} tag="span" />
                </div>
                <div>
                  <i className="fa-solid fa-clock" style={{ marginRight: 6, color: "var(--primary-gold)" }} />
                  <InlineText id={componentId} propName="hoursText" value={hoursText} tag="span" />
                </div>
              </div>
            </div>
            <div className="header" style={{ position: "relative" }}>
              <div className="container navbar" style={{ justifyContent: "space-between" }}>
                <ul className="nav-links" style={{ display: "flex", gap: 24 }}>
                  <li><a href="#" className="nav-link active"><InlineText id={componentId} propName="link1" value={link1} tag="span" /></a></li>
                  <li><a href="#services" className="nav-link"><InlineText id={componentId} propName="link2" value={link2} tag="span" /></a></li>
                </ul>
                <a href="#" className="logo">
                  <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
                  <span><InlineText id={componentId} propName="logoText" value={logoText} tag="span" /></span>
                </a>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <ul className="nav-links" style={{ display: "flex", gap: 24 }}>
                    <li><a href="#doctors" className="nav-link"><InlineText id={componentId} propName="link3" value={link3} tag="span" /></a></li>
                    <li><a href="#contact" className="nav-link"><InlineText id={componentId} propName="link4" value={link4} tag="span" /></a></li>
                  </ul>
                  <button className="btn btn-outline open-booking-modal">
                    <InlineText id={componentId} propName="ctaText" value={ctaText} tag="span" />
                  </button>
                </div>
              </div>
            </div>
          </header>
        );
      },
    },

    FooterSection: {
      label: "Footer (Original 4-Column)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        address: { type: "textarea", label: "Address" },
        phone: { type: "text", label: "Phone Number" },
        email: { type: "text", label: "Email Address" },
        facebookUrl: { type: "text", label: "Facebook URL" },
        twitterUrl: { type: "text", label: "Twitter URL" },
        whatsappUrl: { type: "text", label: "WhatsApp URL" },
        instagramUrl: { type: "text", label: "Instagram URL" },
        youtubeUrl: { type: "text", label: "YouTube URL" },
        quickLinksTitle: { type: "text", label: "Quick Links Title" },
        link1Text: { type: "text", label: "Link 1 Text" },
        link2Text: { type: "text", label: "Link 2 Text" },
        link3Text: { type: "text", label: "Link 3 Text" },
        link4Text: { type: "text", label: "Link 4 Text" },
        link5Text: { type: "text", label: "Link 5 Text" },
        link6Text: { type: "text", label: "Link 6 Text" },
        openingHoursTitle: { type: "text", label: "Opening Hours Title" },
        mondayHours: { type: "text", label: "Monday Hours" },
        tuesdayHours: { type: "text", label: "Tuesday Hours" },
        thursdayHours: { type: "text", label: "Thursday Hours" },
        fridayHours: { type: "text", label: "Friday Hours" },
        saturdayHours: { type: "text", label: "Saturday Hours" },
        sundayHours: { type: "text", label: "Sunday Hours" },
        newsletterTitleHtml: { type: "textarea", label: "Newsletter Title (HTML)" },
        newsletterPlaceholder: { type: "text", label: "Newsletter Input Placeholder" },
        newsletterBtnText: { type: "text", label: "Newsletter Button Text" },
        copyright: { type: "text", label: "Copyright Text" },
      },
      defaultProps: {
        logoText: "VetPet",
        address: "555 A, East Manster Street, Ready Halley Neon, Uk 4512",
        phone: "+00 123 456 78 44",
        email: "SupportInfo@gmail.com",
        facebookUrl: "#",
        twitterUrl: "#",
        whatsappUrl: "#",
        instagramUrl: "#",
        youtubeUrl: "#",
        quickLinksTitle: "Quick Links",
        link1Text: "Animal Rescue",
        link2Text: "Humane Education",
        link3Text: "Animal Hospital",
        link4Text: "Street Animal Feeding",
        link5Text: "Homepage 01",
        link6Text: "Pricing Table",
        openingHoursTitle: "Opening Hours",
        mondayHours: "8.00 - 21.00",
        tuesdayHours: "8.00 - 21.00",
        thursdayHours: "8.00 - 21.00",
        fridayHours: "8.00 - 21.00",
        saturdayHours: "8.00 - 21.00",
        sundayHours: "8.00 - 21.00",
        newsletterTitleHtml: "Subscribe to our<br>newsletter",
        newsletterPlaceholder: "Type Your E-mail",
        newsletterBtnText: "Subscribe Now",
        copyright: "Copyright Â© 2025. All Rights Reserved.",
      },
      render: function FooterSectionRender({
        logoText = "",
        address = "",
        phone = "",
        email = "",
        facebookUrl = "",
        twitterUrl = "",
        whatsappUrl = "",
        instagramUrl = "",
        youtubeUrl = "",
        quickLinksTitle = "",
        link1Text = "",
        link2Text = "",
        link3Text = "",
        link4Text = "",
        link5Text = "",
        link6Text = "",
        openingHoursTitle = "",
        mondayHours = "",
        tuesdayHours = "",
        thursdayHours = "",
        fridayHours = "",
        saturdayHours = "",
        sundayHours = "",
        newsletterTitleHtml = "",
        newsletterPlaceholder = "",
        newsletterBtnText = "",
        copyright = "",
        puck,
        id,
      }: Partial<{
        logoText: string;
        address: string;
        phone: string;
        email: string;
        facebookUrl: string;
        twitterUrl: string;
        whatsappUrl: string;
        instagramUrl: string;
        youtubeUrl: string;
        quickLinksTitle: string;
        link1Text: string;
        link2Text: string;
        link3Text: string;
        link4Text: string;
        link5Text: string;
        link6Text: string;
        openingHoursTitle: string;
        mondayHours: string;
        tuesdayHours: string;
        thursdayHours: string;
        fridayHours: string;
        saturdayHours: string;
        sundayHours: string;
        newsletterTitleHtml: string;
        newsletterPlaceholder: string;
        newsletterBtnText: string;
        copyright: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) {
        const componentId = id || puck?.id;
        const { isEditing } = useEditorContext();
        const { socialWhatsapp, socialInstagram } = useSiteSocial();
        const hasSiteWa = Boolean(normalizeWhatsAppDigits(socialWhatsapp));
        const resolvedWhatsappUrl = resolveWhatsAppHref({
          siteWhatsapp: socialWhatsapp,
          propHref: whatsappUrl,
        });
        const resolvedInstagramUrl = resolveInstagramHref({
          siteInstagram: socialInstagram,
          propHref: instagramUrl,
          fallbackHref: "#",
        });
        const isWaExternal = isExternalHttpUrl(resolvedWhatsappUrl);
        const isIgExternal = isExternalHttpUrl(resolvedInstagramUrl);
        return (
          <footer className="footer" id="contact">
            <div className="container">
              <div className="footer-grid">
                <div className="footer-col-about">
                  <a href="#" className="logo">
                    <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
                    <span><InlineText id={componentId} propName="logoText" value={logoText} tag="span" /></span>
                  </a>
                  <p className="footer-address">
                    <InlineText id={componentId} propName="address" value={address} tag="span" multiline />
                  </p>
                  <p className="footer-contact">
                    {!isEditing && hasSiteWa ? (
                      <a
                        href={resolvedWhatsappUrl}
                        target={isWaExternal ? "_blank" : undefined}
                        rel={isWaExternal ? "noopener noreferrer" : undefined}
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {formatWhatsAppDisplay(socialWhatsapp)}
                      </a>
                    ) : (
                      <InlineText id={componentId} propName="phone" value={phone} tag="span" />
                    )}
                  </p>
                  <p className="footer-contact">
                    <InlineText id={componentId} propName="email" value={email} tag="span" />
                  </p>

                  <div className="footer-socials">
                    <a href={sanitizeHref(facebookUrl)} className="social-icon" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                    <a href={sanitizeHref(twitterUrl)} className="social-icon" aria-label="Twitter"><i className="fa-brands fa-twitter" /></a>
                    <a
                      href={sanitizeHref(resolvedWhatsappUrl)}
                      target={isWaExternal ? "_blank" : undefined}
                      rel={isWaExternal ? "noopener noreferrer" : undefined}
                      className="social-icon"
                      aria-label="WhatsApp"
                    >
                      <i className="fa-brands fa-whatsapp" />
                    </a>
                    <a
                      href={sanitizeHref(resolvedInstagramUrl)}
                      target={isIgExternal ? "_blank" : undefined}
                      rel={isIgExternal ? "noopener noreferrer" : undefined}
                      className="social-icon"
                      aria-label="Instagram"
                    >
                      <i className="fa-brands fa-instagram" />
                    </a>
                    <a href={sanitizeHref(youtubeUrl)} className="social-icon" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
                  </div>
                </div>

                <div>
                  <h4 className="footer-col-title">
                    <InlineText id={componentId} propName="quickLinksTitle" value={quickLinksTitle} tag="span" />
                  </h4>
                  <ul className="footer-links">
                    <li><a href="#"><InlineText id={componentId} propName="link1Text" value={link1Text} tag="span" /></a></li>
                    <li><a href="#"><InlineText id={componentId} propName="link2Text" value={link2Text} tag="span" /></a></li>
                    <li><a href="#"><InlineText id={componentId} propName="link3Text" value={link3Text} tag="span" /></a></li>
                    <li><a href="#"><InlineText id={componentId} propName="link4Text" value={link4Text} tag="span" /></a></li>
                    <li><a href="#"><InlineText id={componentId} propName="link5Text" value={link5Text} tag="span" /></a></li>
                    <li><a href="#"><InlineText id={componentId} propName="link6Text" value={link6Text} tag="span" /></a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="footer-col-title">
                    <InlineText id={componentId} propName="openingHoursTitle" value={openingHoursTitle} tag="span" />
                  </h4>
                  <ul className="opening-hours-list">
                    <li className="opening-hours-item"><span className="day">Monday</span> <span><InlineText id={componentId} propName="mondayHours" value={mondayHours} tag="span" /></span></li>
                    <li className="opening-hours-item"><span className="day">Tuesday</span> <span><InlineText id={componentId} propName="tuesdayHours" value={tuesdayHours} tag="span" /></span></li>
                    <li className="opening-hours-item"><span className="day">Thursday</span> <span><InlineText id={componentId} propName="thursdayHours" value={thursdayHours} tag="span" /></span></li>
                    <li className="opening-hours-item"><span className="day">Friday</span> <span><InlineText id={componentId} propName="fridayHours" value={fridayHours} tag="span" /></span></li>
                    <li className="opening-hours-item"><span className="day">Saturday</span> <span><InlineText id={componentId} propName="saturdayHours" value={saturdayHours} tag="span" /></span></li>
                    <li className="opening-hours-item"><span className="day">Sunday</span> <span><InlineText id={componentId} propName="sundayHours" value={sundayHours} tag="span" /></span></li>
                  </ul>
                </div>

                <div>
                  <div className="newsletter-box">
                    <h4 className="newsletter-title" dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(newsletterTitleHtml) }} />
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                      <input type="email" className="newsletter-input" placeholder={newsletterPlaceholder} required />
                      <button type="submit" className="newsletter-btn">
                        <InlineText id={componentId} propName="newsletterBtnText" value={newsletterBtnText} tag="span" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="footer-bottom">
                <div className="footer-bottom-links">
                  <a href="#">Support</a> / <a href="#">Terms &amp; Conditions</a> / <a href="#">Privacy Policy</a> / <a href="#">Career</a>
                </div>
                <div>
                  <InlineText id={componentId} propName="copyright" value={copyright} tag="span" />
                </div>
              </div>
            </div>
          </footer>
        );
      },
    },

    FooterMinimal: {
      label: "Footer (Minimalist)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        tagline: { type: "text", label: "Tagline" },
        copyright: { type: "text", label: "Copyright" },
      },
      defaultProps: {
        logoText: "VetPet",
        tagline: "Providing world class healthcare for your pets since 2020.",
        copyright: "Â© 2025 VetPet. All rights reserved.",
      },
      render: function FooterMinimalRender({ logoText = "", tagline = "", copyright = "", puck, id }: Partial<{
        logoText: string;
        tagline: string;
        copyright: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) {
        const componentId = id || puck?.id;
        const { socialWhatsapp, socialInstagram } = useSiteSocial();
        const waHref = resolveWhatsAppHref({ siteWhatsapp: socialWhatsapp });
        const igHref = resolveInstagramHref({ siteInstagram: socialInstagram, fallbackHref: "#" });
        const isWaExternal = isExternalHttpUrl(waHref);
        const isIgExternal = isExternalHttpUrl(igHref);
        return (
          <footer style={{ background: "var(--dark-footer)", color: "#fff", padding: "40px 0 20px" }}>
            <div className="container" style={{ textAlign: "center" }}>
              <a href="#" className="logo" style={{ justifyContent: "center", marginBottom: 12 }}>
                <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
                <span><InlineText id={componentId} propName="logoText" value={logoText} tag="span" /></span>
              </a>
              <p style={{ color: "#C2B6AE", fontSize: "0.95rem", marginBottom: 20 }}>
                <InlineText id={componentId} propName="tagline" value={tagline} tag="span" multiline />
              </p>
              <div className="footer-socials" style={{ justifyContent: "center", marginBottom: 24 }}>
                <a href="#" className="social-icon" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                <a
                  href={igHref}
                  target={isIgExternal ? "_blank" : undefined}
                  rel={isIgExternal ? "noopener noreferrer" : undefined}
                  className="social-icon"
                  aria-label="Instagram"
                >
                  <i className="fa-brands fa-instagram" />
                </a>
                <a
                  href={waHref}
                  target={isWaExternal ? "_blank" : undefined}
                  rel={isWaExternal ? "noopener noreferrer" : undefined}
                  className="social-icon"
                  aria-label="WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp" />
                </a>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 16, fontSize: "0.85rem", color: "#8C7D75" }}>
                <InlineText id={componentId} propName="copyright" value={copyright} tag="span" />
              </div>
            </div>
          </footer>
        );
      },
    },
};


