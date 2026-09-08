"use client";

import { useEffect } from "react";

import { getThemeHref, THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL } from "@/lib/puckeditor/theme-utils";

interface UseIframeInteractionsParams {
  iframeDoc?: Document;
  layoutId?: string;
  themeOverrides?: any;
}

export function useIframeInteractions({
  iframeDoc,
  layoutId,
  themeOverrides,
}: UseIframeInteractionsParams) {
  // Preconnect and inject Google fonts & the single active theme stylesheet & sync parent Tailwind CSS
  useEffect(() => {
    if (!iframeDoc || !iframeDoc.head) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const activeThemePath = getThemeHref(layoutId);

    const syncHeadStyles = () => {
      if (typeof window === "undefined" || !window.document || !iframeDoc.head) return;
      const parentHead = window.document.head;
      if (!parentHead) return;

      // Copy link rel="stylesheet" (excluding extraneous parent theme links)
      parentHead.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
        const href = link.getAttribute("href");
        if (href && !href.includes("/themes/") && !iframeDoc.querySelector(`link[href="${href}"]`)) {
          const clonedLink = iframeDoc.createElement("link");
          clonedLink.rel = "stylesheet";
          clonedLink.href = href;
          iframeDoc.head.appendChild(clonedLink);
        }
      });

      // Copy style tags (compiled Tailwind CSS in dev / production)
      parentHead.querySelectorAll("style").forEach((styleEl, index) => {
        const styleId = styleEl.id || `parent-head-style-${index}`;
        let clonedStyle = iframeDoc.getElementById(styleId) as HTMLStyleElement | null;
        if (!clonedStyle) {
          clonedStyle = iframeDoc.createElement("style");
          clonedStyle.id = styleId;
          iframeDoc.head.appendChild(clonedStyle);
        }
        if (styleEl.textContent && clonedStyle.textContent !== styleEl.textContent) {
          clonedStyle.textContent = styleEl.textContent;
        }
      });
    };

    syncHeadStyles();

    // Observe parent head mutations to catch dynamically loaded Next.js stylesheets
    let observer: MutationObserver | null = null;
    if (typeof window !== "undefined" && window.document?.head) {
      observer = new MutationObserver(() => syncHeadStyles());
      observer.observe(window.document.head, { childList: true, subtree: true });
    }

    const preconnects = [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
    ];
    preconnects.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "preconnect";
        link.href = href;
        if (href.includes("gstatic")) link.crossOrigin = "anonymous";
        iframeDoc.head.appendChild(link);
      }
    });

    // 1. Google Fonts and Font Awesome
    [THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL].forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        iframeDoc.head.appendChild(link);
      }
    });

    // 2. Remove any other theme stylesheets that do not belong to the active template
    iframeDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("/themes/") && !href.includes(activeThemePath)) {
        link.remove();
      }
    });

    // 3. Inject ONLY the single active theme stylesheet
    const activeThemeUrl = `${origin}${activeThemePath}`;
    const themeLinkId = "puck-active-theme-link";
    let themeLink = iframeDoc.getElementById(themeLinkId) as HTMLLinkElement | null;
    if (!themeLink) {
      themeLink = iframeDoc.createElement("link");
      themeLink.id = themeLinkId;
      themeLink.rel = "stylesheet";
      iframeDoc.head.appendChild(themeLink);
    }
    if (themeLink.href !== activeThemeUrl) {
      themeLink.href = activeThemeUrl;
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [iframeDoc, layoutId]);

  // Inject themeOverrides CSS colors dynamically into iframe
  useEffect(() => {
    if (!iframeDoc || !themeOverrides) return;
    const primary = themeOverrides.primary || themeOverrides.primaryColor;
    const secondary = themeOverrides.secondary || themeOverrides.secondaryColor;
    const background = themeOverrides.background || themeOverrides.bgColor || themeOverrides.backgroundColor;
    const textColor = themeOverrides.text || themeOverrides.textColor;

    const id = "puck-theme-colors-custom";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
    }

    let css = "";
    if (primary) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme, .readly-theme {
          --color-sage: ${primary} !important;
          --primary-gold: ${primary} !important;
          --primary-gold-hover: color-mix(in srgb, ${primary} 85%, #000) !important;
          --primary-orange: ${primary} !important;
          --primary-orange-dark: color-mix(in srgb, ${primary} 85%, #000) !important;
          --ip-primary: ${primary} !important;
          --color-primary: ${primary} !important;
          --sc-primary: ${primary} !important;
          --sc-primary-hover: color-mix(in srgb, ${primary} 85%, #000) !important;
          --sc-primary-active: color-mix(in srgb, ${primary} 70%, #000) !important;
          --sc-primary-light: color-mix(in srgb, ${primary} 12%, transparent) !important;
          --sc-primary-tint: color-mix(in srgb, ${primary} 8%, transparent) !important;
          --sc-border-brand: color-mix(in srgb, ${primary} 20%, transparent) !important;
          --lm-primary: ${primary} !important;
          --lm-gold: ${primary} !important;
          --lm-gold-dark: color-mix(in srgb, ${primary} 85%, #000) !important;
          --lm-gold-12: color-mix(in srgb, ${primary} 12%, transparent) !important;
          --lm-gold-22: color-mix(in srgb, ${primary} 22%, transparent) !important;
          --lm-gold-32: color-mix(in srgb, ${primary} 32%, transparent) !important;
          --lm-gold-50: color-mix(in srgb, ${primary} 50%, transparent) !important;
          --mode-primary: ${primary} !important;
          --mode-accent: ${primary} !important;
          --mode-accent-dark: color-mix(in srgb, ${primary} 80%, #000) !important;
          --mode-accent-15: color-mix(in srgb, ${primary} 15%, transparent) !important;
          --mode-accent-25: color-mix(in srgb, ${primary} 25%, transparent) !important;
          --rd-primary: ${primary} !important;
          --rd-primary-hover: color-mix(in srgb, ${primary} 85%, #000) !important;
          --rd-primary-active: color-mix(in srgb, ${primary} 70%, #000) !important;
          --rd-primary-light: color-mix(in srgb, ${primary} 8%, transparent) !important;
          --rd-primary-glow: color-mix(in srgb, ${primary} 22%, transparent) !important;
          --rd-primary-border: color-mix(in srgb, ${primary} 20%, transparent) !important;
        }
        .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us, .btn-hero-primary, .btn-view-all, .sc-btn-primary, .lm-btn-gold, .mode-btn-primary, .rd-btn-primary, .btn-terracotta, .btn-primary-orange, .zip-submit-btn, .experience-badge, .logo-paw {
          background-color: ${primary} !important;
          border-color: ${primary} !important;
        }
        .sc-badge, .section-badge, .section-subtitle, .logo-highlight, .lm-eyebrow, .phone-link:hover, .stars {
          color: ${primary} !important;
        }
        .sc-badge {
          background-color: color-mix(in srgb, ${primary} 12%, transparent) !important;
        }
        .sc-cta-box {
          background-color: ${primary} !important;
        }
        .sc-cta-box h2, .sc-cta-box p, .sc-cta-box span:not(.sc-cta-btn-white *) {
          color: #ffffff !important;
        }
        .sc-cta-btn-white, .sc-cta-btn-white *, .sc-cta-btn-white span {
          background-color: #ffffff !important;
          color: ${primary} !important;
        }
      `;
    }
    if (secondary) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme, .readly-theme {
          --color-terracotta: ${secondary} !important;
          --color-terracotta-dark: color-mix(in srgb, ${secondary} 85%, #000) !important;
          --primary-gold-light: color-mix(in srgb, ${secondary} 20%, #fff) !important;
          --primary-orange-light: color-mix(in srgb, ${secondary} 25%, #fff) !important;
          --color-sage-light: color-mix(in srgb, ${secondary} 30%, #fff) !important;
          --ip-secondary: ${secondary} !important;
          --color-secondary: ${secondary} !important;
          --sc-secondary: ${secondary} !important;
          --sc-secondary-light: color-mix(in srgb, ${secondary} 15%, #fff) !important;
          --lm-secondary: ${secondary} !important;
          --mode-secondary: ${secondary} !important;
          --rd-secondary: ${secondary} !important;
          --rd-secondary-light: color-mix(in srgb, ${secondary} 12%, #fff) !important;
        }
        .btn-secondary, .btn-hero-secondary, .sc-btn-secondary, .lm-btn-outline, .mode-btn-outline, .rd-btn-secondary, .btn-outline {
          border-color: ${secondary} !important;
          color: ${secondary} !important;
        }
      `;
    }
    if (background) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme, .readly-theme, body {
          --color-bg: ${background} !important;
          --bg-cream: ${background} !important;
          --bg-cream-darker: color-mix(in srgb, ${background} 92%, #000) !important;
          --gray-bg: ${background} !important;
          --ip-background: ${background} !important;
          --color-background: ${background} !important;
          --sc-bg: ${background} !important;
          --sc-bg-alt: color-mix(in srgb, ${background} 94%, #000) !important;
          --sc-bg-low: color-mix(in srgb, ${background} 94%, #000) !important;
          --sc-bg-high: color-mix(in srgb, ${background} 88%, #000) !important;
          --sc-card-bg: color-mix(in srgb, ${background} 98%, #fff) !important;
          --lm-bg: ${background} !important;
          --lm-surface: color-mix(in srgb, ${background} 88%, #fff) !important;
          --lm-card: color-mix(in srgb, ${background} 78%, #fff) !important;
          --mode-bg: ${background} !important;
          --mode-surface-soft: color-mix(in srgb, ${background} 94%, #1A1918) !important;
          --mode-surface-muted: color-mix(in srgb, ${background} 88%, #1A1918) !important;
          --rd-bg: ${background} !important;
          --rd-surface: color-mix(in srgb, ${background} 96%, #4F46E5) !important;
          --rd-surface-soft: color-mix(in srgb, ${background} 92%, #4F46E5) !important;
          background-color: ${background} !important;
        }
      `;
    }
    if (textColor) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme, .readly-theme {
          --color-dark: ${textColor} !important;
          --text-dark: ${textColor} !important;
          --deep-espresso: ${textColor} !important;
          --dark-brown: ${textColor} !important;
          --ip-foreground: ${textColor} !important;
          --color-text: ${textColor} !important;
          --color-muted: color-mix(in srgb, ${textColor} 65%, transparent) !important;
          --text-muted: color-mix(in srgb, ${textColor} 65%, transparent) !important;
          --text-light-muted: color-mix(in srgb, ${textColor} 50%, transparent) !important;
          --sc-text: ${textColor} !important;
          --sc-text-variant: color-mix(in srgb, ${textColor} 82%, #000) !important;
          --sc-text-muted: color-mix(in srgb, ${textColor} 60%, transparent) !important;
          --lm-text: ${textColor} !important;
          --lm-cream: ${textColor} !important;
          --lm-cream-muted: color-mix(in srgb, ${textColor} 72%, transparent) !important;
          --lm-cream-62: color-mix(in srgb, ${textColor} 62%, transparent) !important;
          --lm-cream-60: color-mix(in srgb, ${textColor} 60%, transparent) !important;
          --lm-cream-50: color-mix(in srgb, ${textColor} 50%, transparent) !important;
          --lm-cream-45: color-mix(in srgb, ${textColor} 45%, transparent) !important;
          --lm-cream-40: color-mix(in srgb, ${textColor} 40%, transparent) !important;
          --lm-cream-30: color-mix(in srgb, ${textColor} 30%, transparent) !important;
          --lm-cream-22: color-mix(in srgb, ${textColor} 22%, transparent) !important;
          --lm-cream-18: color-mix(in srgb, ${textColor} 18%, transparent) !important;
          --lm-cream-16: color-mix(in srgb, ${textColor} 16%, transparent) !important;
          --lm-cream-14: color-mix(in srgb, ${textColor} 14%, transparent) !important;
          --lm-cream-12: color-mix(in srgb, ${textColor} 12%, transparent) !important;
          --lm-cream-10: color-mix(in srgb, ${textColor} 10%, transparent) !important;
          --lm-cream-08: color-mix(in srgb, ${textColor} 8%, transparent) !important;
          --lm-cream-06: color-mix(in srgb, ${textColor} 6%, transparent) !important;
          --lm-cream-04: color-mix(in srgb, ${textColor} 4%, transparent) !important;
          --lm-border: color-mix(in srgb, ${textColor} 14%, transparent) !important;
          --lm-border-strong: color-mix(in srgb, ${textColor} 40%, transparent) !important;
          --mode-text: ${textColor} !important;
          --mode-text-muted: color-mix(in srgb, ${textColor} 70%, transparent) !important;
          --mode-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent) !important;
          --mode-border: color-mix(in srgb, ${textColor} 12%, transparent) !important;
          --mode-border-strong: color-mix(in srgb, ${textColor} 28%, transparent) !important;
          --rd-text: ${textColor} !important;
          --rd-text-muted: color-mix(in srgb, ${textColor} 65%, transparent) !important;
          --rd-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent) !important;
          --rd-border: color-mix(in srgb, ${textColor} 14%, transparent) !important;
        }
        :where(.puck-site-render, .public-page) :where(h1, h2, h3, h4):not(footer *, .sc-footer *, .lm-footer *, .mode-footer *, .sc-cta-box *, .cta-box *, .bg-primary *, .bg-slate-900 *, [class*="bg-black"] *, [class*="bg-slate-900"] *, [class*="from-black"] *) {
          color: ${textColor} !important;
        }
        .sc-section-title, .lm-section-title, .lm-hero-title, .section-heading, .hero-title-pet, .hero-title-health {
          color: ${textColor} !important;
        }
        .sc-footer h4, .sc-footer strong, .sc-footer .font-bold.text-white, .sc-footer span.text-white {
          color: #f8fafc !important;
        }
        .sc-footer p, .sc-footer li, .sc-footer a {
          color: #94a3b8 !important;
        }
        .sc-footer a:hover {
          color: #ffffff !important;
        }
      `;
    }
    style.textContent = css;
  }, [iframeDoc, themeOverrides]);

  // Inject a no-breakpoint override so the editor preview always renders desktop layout
  useEffect(() => {
    if (!iframeDoc) return;
    const id = "puck-editor-no-breakpoint";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
    }
    style.textContent = `
      /* Global Editor Reset */
      *, *::before, *::after {
        box-sizing: border-box;
      }
      html, body {
        margin: 0;
        padding: 0;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      /* Details / summary marker reset */
      details > summary {
        list-style: none !important;
        outline: none !important;
      }
      details > summary::-webkit-details-marker {
        display: none !important;
      }

      /* Editor: keep desktop grid layout — ignore viewport breakpoints */
      .hero-grid { --grid-cols: unset !important; }
      .about-grid-container { --about-grid-cols: unset !important; }
      .about-stats-grid { --about-stats-cols: unset !important; }
      .services-grid { --services-cols: unset !important; }
      .services-cards-grid { --services-cards-cols: unset !important; }
      .why-features-grid { --why-cols: unset !important; }
      .doctors-grid { --doctors-cols: unset !important; }
      .testimonials-grid { --testimonials-cols: unset !important; }
      .custom-columns-grid { --custom-cols: unset !important; }
      .hero-left, .hero-right { text-align: unset !important; align-items: unset !important; }
      .hero-description { text-align: unset !important; }
      .hero-cta-group { justify-content: unset !important; }
      .nav-links { display: flex !important; position: static !important; flex-direction: row !important; }

      /* SmileCare Layout Editor Canvas desktop preservation */
      .puck-site-render .sc-section-header,
      .public-page .sc-section-header,
      .sc-section-header {
        text-align: center !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .puck-site-render .sc-section-title,
      .public-page .sc-section-title,
      .sc-section-title {
        text-align: center !important;
        width: 100% !important;
      }
      .puck-site-render .sc-section-subtitle,
      .public-page .sc-section-subtitle,
      .sc-section-subtitle {
        text-align: center !important;
        width: 100% !important;
        max-width: 38rem !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .puck-site-render .sc-badge,
      .public-page .sc-badge,
      .sc-badge {
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media (min-width: 768px) {
        .puck-site-render .sc-hero-grid,
        .public-page .sc-hero-grid {
          display: grid !important;
          grid-template-columns: 1.2fr 0.8fr !important;
          gap: 2.5rem !important;
          align-items: center !important;
        }
        .puck-site-render .sc-bento-grid,
        .public-page .sc-bento-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.25rem !important;
        }
        .puck-site-render .sc-bento-card-large,
        .public-page .sc-bento-card-large {
          grid-column: span 2 !important;
        }
        .puck-site-render .sc-services-grid,
        .public-page .sc-services-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.25rem !important;
        }
        .puck-site-render .sc-doctors-grid,
        .public-page .sc-doctors-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.5rem !important;
        }
        .puck-site-render .sc-gallery-grid,
        .public-page .sc-gallery-grid {
          display: grid !important;
          grid-template-columns: repeat(4, 1fr) !important;
          gap: 1rem !important;
        }
        .puck-site-render .sc-testi-grid,
        .public-page .sc-testi-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.25rem !important;
        }
        .puck-site-render .sc-footer-grid,
        .public-page .sc-footer-grid {
          display: grid !important;
          grid-template-columns: 1.3fr 1fr 0.9fr 1.1fr !important;
          gap: 2rem !important;
        }
        .puck-site-render .sc-navbar nav,
        .public-page .sc-navbar nav {
          display: flex !important;
        }
        .puck-site-render .sc-navbar .open-booking-modal,
        .public-page .sc-navbar .open-booking-modal {
          display: inline-flex !important;
        }
        .puck-site-render .sc-navbar button[aria-label="Toggle mobile menu"],
        .public-page .sc-navbar button[aria-label="Toggle mobile menu"] {
          display: none !important;
        }

        /* Lumière Layout Editor Canvas desktop preservation */
        .puck-site-render .lm-about-grid,
        .public-page .lm-about-grid {
          display: grid !important;
          grid-template-columns: 0.95fr 1.05fr !important;
          gap: 4.5rem !important;
          align-items: center !important;
        }
        .puck-site-render .lm-about-stats,
        .public-page .lm-about-stats {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.5rem !important;
        }
        .puck-site-render .lm-menu-grid,
        .public-page .lm-menu-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.6rem !important;
        }
        .puck-site-render .lm-gallery-grid,
        .public-page .lm-gallery-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.2rem !important;
        }
        .puck-site-render .lm-testi-grid,
        .public-page .lm-testi-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.6rem !important;
        }
        .puck-site-render .lm-reservation-info-grid,
        .public-page .lm-reservation-info-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.6rem !important;
        }
        .puck-site-render .lm-footer-grid,
        .public-page .lm-footer-grid {
          display: grid !important;
          grid-template-columns: 1.4fr 0.8fr 1fr !important;
          gap: 3rem !important;
        }
        .puck-site-render .lm-nav-links,
        .public-page .lm-nav-links {
          display: flex !important;
          position: static !important;
          flex-direction: row !important;
        }
        .puck-site-render .lm-navbar .open-booking-modal,
        .public-page .lm-navbar .open-booking-modal {
          display: inline-flex !important;
        }
        .puck-site-render .lm-navbar button[aria-label="Toggle mobile menu"],
        .public-page .lm-navbar button[aria-label="Toggle mobile menu"] {
          display: none !important;
        }
      }

      /* In editor canvas: set default cursor on interactive buttons & links while keeping inline editing */
      a, button, [role="button"], input[type="submit"] {
        cursor: default !important;
      }
      [contenteditable="true"], input, textarea {
        cursor: text !important;
        pointer-events: auto !important;
      }
      .inline-image-overlay {
        cursor: pointer !important;
        pointer-events: auto !important;
      }
    `;
  }, [iframeDoc]);

  // Intercept all interactive elements (links, buttons, form submissions) inside the editor iframe
  // to completely prevent canvas loop recursion, page reloads, and "confirm leave site" prompts while editing.
  useEffect(() => {
    if (!iframeDoc) return;

    const handleIframeClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // 1. ALWAYS prevent navigation for any click on or inside an anchor tag
      const anchor = target.closest("a");
      if (anchor) {
        e.preventDefault();
      }

      // 2. ALWAYS prevent button actions
      const interactiveBtn = target.closest(
        'button, [role="button"], input[type="submit"], input[type="button"], .btn, .open-booking-modal'
      );
      if (interactiveBtn) {
        e.preventDefault();
      }

      // 3. Allow inline editing and input focusing to work without navigation
      if (
        target.closest('[contenteditable="true"]') ||
        target.closest(".inline-image-overlay") ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA"
      ) {
        return;
      }
    };

    const handleIframeAuxClick = (e: MouseEvent) => {
      // Prevent middle-click navigation
      const target = e.target as HTMLElement;
      if (target?.closest("a, button")) {
        e.preventDefault();
      }
    };

    const handleIframeSubmit = (e: Event) => {
      // Prevent all form submissions in editor iframe to avoid reloading editor inside canvas
      e.preventDefault();
      e.stopPropagation();
    };

    // Attach capture listeners
    iframeDoc.addEventListener("click", handleIframeClick, true);
    iframeDoc.addEventListener("auxclick", handleIframeAuxClick, true);
    iframeDoc.addEventListener("submit", handleIframeSubmit, true);

    // Actively neutralize all <a> tags so browser native link navigation never fires
    const neutralizeLinks = () => {
      iframeDoc.querySelectorAll("a").forEach((link) => {
        if (!link.dataset.puckLinkHandled) {
          link.dataset.puckLinkHandled = "true";
          link.setAttribute("draggable", "false");
          link.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            return false;
          };
        }
      });
    };

    neutralizeLinks();
    let linkObserver: MutationObserver | null = null;
    if (iframeDoc.body) {
      linkObserver = new MutationObserver(() => neutralizeLinks());
      linkObserver.observe(iframeDoc.body, { childList: true, subtree: true });
    }

    // Neutralize window.open inside iframe
    const iframeWin = iframeDoc.defaultView;
    if (iframeWin) {
      try {
        iframeWin.open = () => null;
      } catch (err) {}
    }

    return () => {
      iframeDoc.removeEventListener("click", handleIframeClick, true);
      iframeDoc.removeEventListener("auxclick", handleIframeAuxClick, true);
      iframeDoc.removeEventListener("submit", handleIframeSubmit, true);
      if (linkObserver) {
        linkObserver.disconnect();
      }
    };
  }, [iframeDoc]);
}
