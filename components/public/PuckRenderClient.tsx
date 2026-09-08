"use client";

import React, { useMemo } from "react";

import { Render } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import { getConfig } from "@/lib/puckeditor/config";
import "@puckeditor/core/dist/index.css";
import { getThemeHref, getThemeWrapperClasses, THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL } from "@/lib/puckeditor/theme-utils";
interface PuckRenderClientProps {
  data: Data;
  layoutId?: string;
  themeOverrides?: any;
}

export default function PuckRenderClient({ data, layoutId, themeOverrides }: PuckRenderClientProps) {
  const config = useMemo(() => getConfig(layoutId), [layoutId]);

  const rootProps = data?.root?.props as any;
  const primary =
    themeOverrides?.primary ||
    themeOverrides?.primaryColor ||
    rootProps?.primaryColor;
  const secondary =
    themeOverrides?.secondary ||
    themeOverrides?.secondaryColor ||
    rootProps?.secondaryColor;
  const background =
    themeOverrides?.background ||
    themeOverrides?.bgColor ||
    themeOverrides?.backgroundColor ||
    rootProps?.bgColor ||
    rootProps?.backgroundColor;
  const textColor =
    themeOverrides?.text ||
    themeOverrides?.textColor ||
    rootProps?.textColor ||
    rootProps?.text;

  if (!data || !data.content) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 text-gray-500 text-sm">
        Situs ini belum memiliki konten untuk ditampilkan.
      </div>
    );
  }

  // Hydrate content props with defaultProps from config
  const hydratedContent = data.content.map((item) => {
    const componentConfig = config.components[item.type];
    if (componentConfig && componentConfig.defaultProps) {
      return {
        ...item,
        props: {
          ...componentConfig.defaultProps,
          ...item.props,
        },
      };
    }
    return item;
  });

  const hydratedData = {
    ...data,
    content: hydratedContent,
  };

  return (
    <>
      <link rel="stylesheet" href={THEME_GOOGLE_FONTS_URL} />
      <link rel="stylesheet" href={FONT_AWESOME_CSS_URL} />
      <link rel="stylesheet" href={getThemeHref(layoutId)} />
      <style>{`
        /* Protect theme styles from globals.css overrides on published pages — only for VetCare */
        .public-page.vetcare-theme .navbar {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          margin-top: 0 !important;
          padding-top: 22px !important;
          padding-bottom: 22px !important;
          min-height: auto !important;
          backdrop-filter: none !important;
          position: fixed !important;
          max-width: 100% !important;
          width: 100% !important;
        }
        .public-page.vetcare-theme .navbar.scrolled {
          background: var(--glass-bg-dark) !important;
          backdrop-filter: var(--glass-blur) !important;
          border-bottom: 1px solid var(--glass-border) !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
          padding-top: 14px !important;
          padding-bottom: 14px !important;
        }
        .public-page.vetcare-theme .logo {
          color: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .nav-link {
          color: rgba(255, 255, 255, 0.85) !important;
        }
        .public-page.vetcare-theme .nav-link:hover,
        .public-page.vetcare-theme .nav-link.active {
          color: var(--white-clean) !important;
          background: rgba(255, 255, 255, 0.2) !important;
        }
        .public-page.vetcare-theme .btn-book-consult {
          color: var(--text-dark) !important;
          background: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .btn-book-consult:hover {
          color: var(--text-dark) !important;
          background: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .btn-contact-us {
          background-color: var(--white-clean) !important;
          color: var(--text-dark) !important;
        }
        ${primary ? `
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
        ` : ""}
        ${secondary ? `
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
        ` : ""}
        ${background ? `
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
        ` : ""}
        ${textColor ? `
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
        ` : ""}
      `}</style>
      <div className={`puck-site-render public-page min-h-screen bg-white ${getThemeWrapperClasses(layoutId)}`}>
        <Render config={config} data={hydratedData} />
      </div>
    </>
  );
}