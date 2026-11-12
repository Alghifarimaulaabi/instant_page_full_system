"use client";

import React from "react";
import { buildInstagramUrl, buildWhatsAppUrl } from "@/lib/social-links";

export interface FloatingSocialButtonsProps {
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  /**
   * True when the current template already includes a dedicated `*_FloatingWhatsApp` block.
   * When true, avoids rendering a duplicate floating WhatsApp button while still surfacing
   * the floating Instagram button neatly above it.
   */
  hasFloatingWhatsAppBlock?: boolean;
  /**
   * Non-navigating interactive preview inside the Puck editor canvas.
   */
  isEditor?: boolean;
}

const FLOATING_SOCIAL_CSS = `
  [data-floating-social="true"],
  .puck-site-render [data-floating-social="true"],
  .public-page [data-floating-social="true"] {
    position: fixed !important;
    right: 24px !important;
    bottom: 24px !important;
    top: auto !important;
    left: auto !important;
    z-index: 2147482900 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-end !important;
    gap: 12px !important;
    margin: 0 !important;
    padding: 0 !important;
    pointer-events: none !important;
    box-sizing: border-box !important;
  }

  [data-floating-social="true"][data-has-template-wa="true"],
  .puck-site-render [data-floating-social="true"][data-has-template-wa="true"],
  .public-page [data-floating-social="true"][data-has-template-wa="true"] {
    bottom: 92px !important;
  }

  [data-floating-social="true"] .ip-social-item {
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    pointer-events: auto !important;
  }

  [data-floating-social="true"] .ip-social-btn {
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 48px !important;
    height: 48px !important;
    min-width: 48px !important;
    min-height: 48px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 9999px !important;
    border: 1px solid rgba(255, 255, 255, 0.28) !important;
    color: #FFFFFF !important;
    text-decoration: none !important;
    cursor: pointer !important;
    box-shadow: 0 10px 26px rgba(15, 23, 42, 0.22), 0 2px 6px rgba(15, 23, 42, 0.12) !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease !important;
    outline: none !important;
    box-sizing: border-box !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  [data-floating-social="true"] .ip-social-btn[data-platform="whatsapp"] {
    background: #25D366 !important;
    background-color: #25D366 !important;
  }

  [data-floating-social="true"] .ip-social-btn[data-platform="instagram"] {
    background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%) !important;
  }

  [data-floating-social="true"] .ip-social-btn:hover {
    transform: translateY(-2px) scale(1.04) !important;
    box-shadow: 0 14px 32px rgba(15, 23, 42, 0.28), 0 4px 10px rgba(15, 23, 42, 0.16) !important;
    filter: brightness(1.03) !important;
  }

  [data-floating-social="true"] .ip-social-btn[data-platform="whatsapp"]:focus-visible {
    box-shadow: 0 0 0 3px #FFFFFF, 0 0 0 6px #16A34A !important;
  }

  [data-floating-social="true"] .ip-social-btn[data-platform="instagram"]:focus-visible {
    box-shadow: 0 0 0 3px #FFFFFF, 0 0 0 6px #DC2743 !important;
  }

  [data-floating-social="true"] .ip-social-btn svg {
    width: 22px !important;
    height: 22px !important;
    flex-shrink: 0 !important;
    display: block !important;
    color: #FFFFFF !important;
  }

  [data-floating-social="true"] .ip-social-tooltip {
    position: absolute !important;
    right: 58px !important;
    top: 50% !important;
    transform: translateY(-50%) translateX(6px) !important;
    opacity: 0 !important;
    pointer-events: none !important;
    white-space: nowrap !important;
    padding: 6px 12px !important;
    border-radius: 9999px !important;
    background: rgba(15, 23, 42, 0.92) !important;
    color: #FFFFFF !important;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    line-height: 1.2 !important;
    letter-spacing: 0.01em !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.22) !important;
    transition: opacity 0.18s ease, transform 0.18s ease !important;
  }

  [data-floating-social="true"] .ip-social-item:hover .ip-social-tooltip,
  [data-floating-social="true"] .ip-social-btn:focus-visible + .ip-social-tooltip {
    opacity: 1 !important;
    transform: translateY(-50%) translateX(0) !important;
  }

  @media (max-width: 640px) {
    [data-floating-social="true"],
    .puck-site-render [data-floating-social="true"],
    .public-page [data-floating-social="true"] {
      right: 16px !important;
      bottom: 16px !important;
      gap: 10px !important;
    }

    [data-floating-social="true"][data-has-template-wa="true"],
    .puck-site-render [data-floating-social="true"][data-has-template-wa="true"],
    .public-page [data-floating-social="true"][data-has-template-wa="true"] {
      bottom: 84px !important;
    }

    [data-floating-social="true"] .ip-social-tooltip {
      display: none !important;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-floating-social="true"] .ip-social-btn,
    [data-floating-social="true"] .ip-social-tooltip {
      transition: none !important;
    }
  }
`;

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.461 3.49 1.337 5.011L2 22l5.092-1.335a9.97 9.97 0 0 0 4.939 1.307h.004c5.524 0 10.017-4.494 10.017-10.019C22.052 6.494 17.556 2 12.031 2Zm5.833 14.23c-.246.693-1.43 1.326-1.99 1.409-.506.075-1.148.107-1.855-.118-.429-.136-.979-.318-1.685-.622-2.963-1.279-4.897-4.262-5.045-4.459-.147-.197-1.204-1.601-1.204-3.054 0-1.454.763-2.169 1.033-2.464.27-.295.59-.369.786-.369.196 0 .393.002.565.011.181.009.424-.069.664.508.246.591.836 2.044.91 2.192.074.148.123.32.025.517-.098.197-.148.32-.295.492-.148.172-.31.384-.443.516-.148.148-.301.309-.13.604.172.295.764 1.261 1.64 2.043 1.127 1.005 2.078 1.317 2.373 1.464.295.148.467.123.639-.074.172-.197.737-.861.934-1.156.197-.295.394-.246.664-.148.271.098 1.722.812 2.017.96.295.147.492.221.566.344.073.123.073.713-.173 1.406Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FloatingSocialButtons({
  socialWhatsapp,
  socialInstagram,
  hasFloatingWhatsAppBlock = false,
  isEditor = false,
}: FloatingSocialButtonsProps) {
  const waUrl = hasFloatingWhatsAppBlock ? "" : buildWhatsAppUrl(socialWhatsapp);
  const igUrl = buildInstagramUrl(socialInstagram);

  if (!waUrl && !igUrl) {
    return null;
  }

  return (
    <>
      <style data-floating-social-style="true">{FLOATING_SOCIAL_CSS}</style>
      <div
        role="region"
        aria-label="Tautan Media Sosial"
        data-floating-social="true"
        data-has-template-wa={hasFloatingWhatsAppBlock ? "true" : "false"}
      >
        {igUrl && (
          <div className="ip-social-item">
            {isEditor ? (
              <button
                type="button"
                data-platform="instagram"
                className="ip-social-btn"
                aria-label="Pratinjau tombol Instagram"
                title={`Tautan Instagram aktif saat dipublikasikan: ${igUrl}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <InstagramIcon />
              </button>
            ) : (
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-platform="instagram"
                className="ip-social-btn"
                aria-label="Kunjungi Instagram"
              >
                <InstagramIcon />
              </a>
            )}
            <span className="ip-social-tooltip" role="presentation">
              Instagram
            </span>
          </div>
        )}

        {waUrl && (
          <div className="ip-social-item">
            {isEditor ? (
              <button
                type="button"
                data-platform="whatsapp"
                className="ip-social-btn"
                aria-label="Pratinjau tombol WhatsApp"
                title={`Tautan WhatsApp aktif saat dipublikasikan: ${waUrl}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <WhatsAppIcon />
              </button>
            ) : (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-platform="whatsapp"
                className="ip-social-btn"
                aria-label="Chat via WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            )}
            <span className="ip-social-tooltip" role="presentation">
              Chat WhatsApp
            </span>
          </div>
        )}
      </div>
    </>
  );
}

export default FloatingSocialButtons;
