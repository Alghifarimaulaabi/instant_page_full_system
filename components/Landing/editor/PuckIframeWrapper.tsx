"use client";

import React from "react";
import { useIframeInteractions } from "./hooks/useIframeInteractions";
import { getThemeWrapperClasses, type ThemeOverridesInput } from "@/lib/puckeditor/theme-utils";
import InstanPageMark from "@/components/public/InstanPageMark";
import FloatingSocialButtons from "@/components/public/FloatingSocialButtons";

interface PuckIframeWrapperProps {
  children?: React.ReactNode;
  document?: Document;
  layoutId?: string;
  themeOverrides?: ThemeOverridesInput | null;
  showBrandingMark?: boolean;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  hasFloatingWhatsAppBlock?: boolean;
}

/**
 * PuckIframeWrapper — Isolated container for the Puck Editor canvas iframe.
 * Handles font injection, custom theme CSS, desktop breakpoint enforcement,
 * and link-click interception (preventing recursive editor loads inside the canvas).
 */
export function PuckIframeWrapper({
  children,
  document: iframeDoc,
  layoutId,
  themeOverrides,
  showBrandingMark = true,
  socialWhatsapp = null,
  socialInstagram = null,
  hasFloatingWhatsAppBlock = false,
}: PuckIframeWrapperProps) {
  useIframeInteractions({
    iframeDoc,
    layoutId,
    themeOverrides,
  });

  const activeThemeClass = getThemeWrapperClasses(layoutId);

  return (
    <div
      className={`puck-site-render public-page min-h-screen bg-white ${activeThemeClass}`}
      style={{ minHeight: "100vh", overflow: "visible" }}
    >
      {children}
      <FloatingSocialButtons
        socialWhatsapp={socialWhatsapp}
        socialInstagram={socialInstagram}
        hasFloatingWhatsAppBlock={hasFloatingWhatsAppBlock}
        isEditor
      />
      {showBrandingMark && <InstanPageMark isEditor variant="floating" />}
    </div>
  );
}

export default PuckIframeWrapper;
