"use client";

import { useEffect } from "react";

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
  // Preconnect and inject Google fonts & active theme stylesheets
  useEffect(() => {
    if (!iframeDoc) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const activeLayout = layoutId || "petcare";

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

    const cssFiles = [
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Fredoka:wght@300..700&family=Plus+Jakarta+Sans:wght@300..800&display=swap",
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
      `${origin}/themes/${activeLayout}-theme.css`,
    ];
    cssFiles.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        iframeDoc.head.appendChild(link);
      }
    });
  }, [iframeDoc, layoutId]);

  // Inject themeOverrides CSS colors dynamically into iframe
  useEffect(() => {
    if (!iframeDoc || !themeOverrides) return;
    const primary = themeOverrides.primary;
    const secondary = themeOverrides.secondary;
    const background = themeOverrides.background;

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
        :root, .puck-site-render, .public-page {
          --color-sage: ${primary} !important;
          --primary-gold: ${primary} !important;
          --primary-orange: ${primary} !important;
          --ip-primary: ${primary} !important;
        }
        .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us {
          background-color: ${primary} !important;
          border-color: ${primary} !important;
        }
      `;
    }
    if (secondary) {
      css += `
        :root, .puck-site-render, .public-page {
          --color-terracotta: ${secondary} !important;
          --primary-gold-light: ${secondary} !important;
          --primary-orange-light: ${secondary} !important;
          --color-sage-light: ${secondary} !important;
        }
      `;
    }
    if (background) {
      css += `
        :root, .puck-site-render, .public-page, body {
          --color-bg: ${background} !important;
          --bg-cream: ${background} !important;
          --gray-bg: ${background} !important;
          background-color: ${background} !important;
        }
      `;
    }
    style.textContent = css;
  }, [iframeDoc, themeOverrides]);

  // Inject a no-breakpoint override so the editor preview always renders desktop layout
  useEffect(() => {
    if (!iframeDoc) return;
    const id = "puck-editor-no-breakpoint";
    if (iframeDoc.getElementById(id)) return;
    const style = iframeDoc.createElement("style");
    style.id = id;
    style.textContent = `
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
    `;
    iframeDoc.head.appendChild(style);
  }, [iframeDoc]);

  // Intercept all link clicks inside the editor iframe to prevent nested editor looping
  useEffect(() => {
    if (!iframeDoc) return;

    const handleIframeClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // If clicking inside an active inline text editor, let user edit without opening modal or navigating
      const isEditable = Boolean(
        target.isContentEditable ||
        target.closest("[contenteditable='true']") ||
        target.closest(".puck-inline-text")
      );

      // Check if target or any parent is an anchor or booking CTA
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      const bookingEl = target.closest(
        ".open-booking-modal, .btn-book-now, .btn-hero-cta, .btn-book-consult, [href='#book'], [href='#booking'], [href='#contact-btn']"
      );

      // 1. If clicking a booking CTA and NOT editing text, open the GlobalLeadModal
      if (bookingEl && !isEditable) {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent("open-global-lead-modal"));
        return;
      }

      // 2. If it's an anchor tag (or inside one)
      if (anchor) {
        const href = anchor.getAttribute("href");

        // Always prevent default link navigation in the editor canvas!
        e.preventDefault();

        // If not editing text, handle in-page section scrolling
        if (!isEditable && href && href.startsWith("#") && href.length > 1) {
          try {
            const targetSection = iframeDoc.querySelector(href);
            if (targetSection) {
              targetSection.scrollIntoView({ behavior: "smooth" });
            }
          } catch (err) {
            // ignore invalid selectors
          }
        }
      }
    };

    iframeDoc.addEventListener("click", handleIframeClick, true);
    return () => {
      iframeDoc.removeEventListener("click", handleIframeClick, true);
    };
  }, [iframeDoc]);
}
