"use client";

import React, { useMemo } from "react";

import { Render } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import { getConfig } from "@/lib/puckeditor/config";
import {
  getThemeHref,
  getThemeWrapperClasses,
  THEME_GOOGLE_FONTS_URL,
  FONT_AWESOME_CSS_URL,
  generateCustomThemeCss,
  type ThemeOverridesInput,
} from "@/lib/puckeditor/theme-utils";
import InstanPageMark from "@/components/public/InstanPageMark";
import FloatingSocialButtons from "@/components/public/FloatingSocialButtons";
import { SiteSocialProvider } from "@/lib/puckeditor/SiteSocialContext";
import { sanitizePuckData } from "@/lib/puckeditor/sanitize";

interface PuckRenderClientProps {
  data: Data;
  layoutId?: string;
  themeOverrides?: ThemeOverridesInput | unknown;
  showBrandingMark?: boolean;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
}

export default function PuckRenderClient({
  data,
  layoutId,
  themeOverrides: rawThemeOverrides,
  showBrandingMark = true,
  socialWhatsapp = null,
  socialInstagram = null,
}: PuckRenderClientProps) {
  const config = useMemo(() => getConfig(layoutId), [layoutId]);

  const themeOverrides = (
    rawThemeOverrides &&
    typeof rawThemeOverrides === "object" &&
    !Array.isArray(rawThemeOverrides)
      ? rawThemeOverrides
      : undefined
  ) as ThemeOverridesInput | undefined;

  const rootProps = (data?.root?.props || undefined) as
    | Record<string, string | undefined>
    | undefined;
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
  const headingColor =
    themeOverrides?.heading ||
    themeOverrides?.headingColor ||
    textColor;
  const bodyTextColor =
    themeOverrides?.bodyText ||
    themeOverrides?.bodyTextColor ||
    themeOverrides?.paragraphColor ||
    themeOverrides?.subTextColor ||
    rootProps?.bodyTextColor ||
    rootProps?.bodyColor ||
    rootProps?.paragraphColor;

  const customThemeCss = useMemo(() => {
    return generateCustomThemeCss(
      {
        ...(themeOverrides || {}),
        primary,
        secondary,
        background,
        text: textColor,
        heading: headingColor,
        bodyText: bodyTextColor,
      },
      layoutId
    );
  }, [themeOverrides, primary, secondary, background, textColor, headingColor, bodyTextColor, layoutId]);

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

  const hydratedData = sanitizePuckData({
    ...data,
    content: hydratedContent,
  });

  const hasFloatingWhatsAppBlock = hydratedContent.some(
    (item) => typeof item?.type === "string" && item.type.endsWith("_FloatingWhatsApp")
  );

  return (
    <SiteSocialProvider
      socialWhatsapp={socialWhatsapp}
      socialInstagram={socialInstagram}
    >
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
        ${customThemeCss}
      `}</style>
      <div className={`puck-site-render public-page min-h-screen bg-white ${getThemeWrapperClasses(layoutId)}`}>
        <Render config={config} data={hydratedData} />
        <FloatingSocialButtons
          socialWhatsapp={socialWhatsapp}
          socialInstagram={socialInstagram}
          hasFloatingWhatsAppBlock={hasFloatingWhatsAppBlock}
        />
        {showBrandingMark && <InstanPageMark />}
      </div>
    </SiteSocialProvider>
  );
}