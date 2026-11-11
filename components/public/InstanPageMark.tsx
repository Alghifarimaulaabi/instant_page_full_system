"use client";

import React from "react";

export interface InstanPageMarkProps {
  /**
   * When true, renders as a non-navigating locked badge inside the editor/preview canvas
   * outside Puck's editable blocks so it cannot be selected, moved, edited, or deleted.
   */
  isEditor?: boolean;
  /**
   * - "floating": fixed top-right of viewport (live public site & Puck editor iframe)
   * - "contained": positioned top-right inside a relative container (wizard live preview)
   */
  variant?: "floating" | "contained";
  className?: string;
}

const MARK_PROTECTED_CSS = `
  [data-instanpage-mark="true"],
  .puck-site-render [data-instanpage-mark="true"],
  .public-page [data-instanpage-mark="true"] {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    width: auto !important;
    height: auto !important;
    min-width: 0 !important;
    max-width: calc(100% - 16px) !important;
    margin: 0 !important;
    padding: 5px 11px !important;
    border-radius: 9999px !important;
    background: rgba(11, 24, 21, 0.90) !important;
    background-color: rgba(11, 24, 21, 0.90) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(52, 211, 153, 0.38) !important;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), 0 1px 3px rgba(0, 0, 0, 0.14) !important;
    color: #FFFFFF !important;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    line-height: 1.2 !important;
    letter-spacing: 0.01em !important;
    text-decoration: none !important;
    text-transform: none !important;
    white-space: nowrap !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    user-select: none !important;
    -webkit-user-select: none !important;
    box-sizing: border-box !important;
    transform: none !important;
    transition: box-shadow 0.18s ease, border-color 0.18s ease !important;
  }

  [data-instanpage-mark="true"][data-variant="floating"],
  .puck-site-render [data-instanpage-mark="true"][data-variant="floating"],
  .public-page [data-instanpage-mark="true"][data-variant="floating"] {
    position: fixed !important;
    top: 12px !important;
    right: 12px !important;
    bottom: auto !important;
    left: auto !important;
    z-index: 2147483000 !important;
  }

  [data-instanpage-mark="true"][data-variant="contained"] {
    position: absolute !important;
    top: 8px !important;
    right: 8px !important;
    bottom: auto !important;
    left: auto !important;
    z-index: 40 !important;
    padding: 4px 9px !important;
    font-size: 10px !important;
  }

  a[data-instanpage-mark="true"]:hover {
    border-color: rgba(52, 211, 153, 0.7) !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.30), 0 0 0 1px rgba(52, 211, 153, 0.28) !important;
    color: #FFFFFF !important;
  }

  [data-instanpage-mark="true"] .ip-mark-icon {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    line-height: 0 !important;
  }

  [data-instanpage-mark="true"] .ip-mark-text {
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px !important;
    color: #FFFFFF !important;
    font-size: inherit !important;
    line-height: 1.2 !important;
    font-family: inherit !important;
  }

  [data-instanpage-mark="true"] .ip-mark-prefix {
    color: rgba(255, 255, 255, 0.78) !important;
    font-weight: 500 !important;
  }

  [data-instanpage-mark="true"] .ip-mark-brand {
    color: #FFFFFF !important;
    font-weight: 800 !important;
    letter-spacing: -0.01em !important;
  }

  [data-instanpage-mark="true"] .ip-mark-accent {
    color: #34D399 !important;
    font-weight: 800 !important;
  }

  @media (max-width: 640px) {
    [data-instanpage-mark="true"][data-variant="floating"],
    .puck-site-render [data-instanpage-mark="true"][data-variant="floating"],
    .public-page [data-instanpage-mark="true"][data-variant="floating"] {
      top: 8px !important;
      right: 8px !important;
      padding: 4px 9px !important;
      font-size: 10px !important;
      gap: 5px !important;
    }
  }
`;

/**
 * Persistent InstanPage branding badge displayed in the top-right corner
 * for Free-plan landing pages. Rendered outside editable Puck content so
 * it cannot be removed by users unless they upgrade to a paid plan.
 */
export function InstanPageMark({
  isEditor = false,
  variant = "floating",
  className = "",
}: InstanPageMarkProps) {
  const brandUrl = process.env.NEXT_PUBLIC_APP_URL || "https://instan.page";

  const baseInlineStyle: React.CSSProperties = {
    position: variant === "contained" ? "absolute" : "fixed",
    top: variant === "contained" ? 8 : 12,
    right: variant === "contained" ? 8 : 12,
    zIndex: variant === "contained" ? 40 : 2147483000,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: variant === "contained" ? "4px 9px" : "5px 11px",
    borderRadius: 9999,
    backgroundColor: "rgba(11, 24, 21, 0.90)",
    border: "1px solid rgba(52, 211, 153, 0.38)",
    color: "#FFFFFF",
    fontSize: variant === "contained" ? 10 : 11,
    fontWeight: 600,
    lineHeight: 1.2,
    textDecoration: "none",
    userSelect: "none",
    cursor: isEditor || variant === "contained" ? "default" : "pointer",
  };

  const innerContent = (
    <>
      <span className="ip-mark-icon" aria-hidden="true">
        <svg
          width={variant === "contained" ? 10 : 11}
          height={variant === "contained" ? 14 : 15}
          viewBox="0 0 97 138"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M92.2487 6.83822e-06C93.9979 6.83822e-06 95.4159 1.40421 95.4159 3.13637V134.864C95.4159 136.596 93.9979 138 92.2487 138H60.5763C58.8271 138 57.4091 136.596 57.4091 134.864V123.792C57.4091 122.06 58.8271 120.656 60.5763 120.656H72.9529C74.7021 120.656 76.1201 119.252 76.1201 117.519V20.4806C76.1201 18.7485 74.7021 17.3443 72.9529 17.3443H60.5763C58.8271 17.3443 57.4091 15.9401 57.4091 14.2079V3.13637C57.4091 1.4042 58.8271 6.83822e-06 60.5763 6.83822e-06H92.2487Z"
            fill="#FFFFFF"
          />
          <path
            d="M43.0141 28.2273C45.4523 24.0455 51.5476 24.0455 53.9858 28.2273L96.1211 100.496C99.2116 105.797 93.5906 111.894 87.9792 109.327L51.1554 92.4853C49.4702 91.7145 47.5284 91.7145 45.8431 92.4853L9.02089 109.327C3.4095 111.894 -2.21161 105.797 0.878906 100.496L43.0141 28.2273Z"
            fill="#34D399"
          />
          <path
            d="M13.0677 138C11.3185 138 9.90049 136.596 9.90049 134.864V3.13636C9.90049 1.40419 11.3185 0 13.0677 0H44.7401C46.4893 0 47.9074 1.4042 47.9074 3.13636V14.2079C47.9074 15.9401 46.4893 17.3443 44.7401 17.3443H32.3635C30.6143 17.3443 29.1963 18.7485 29.1963 20.4806V117.519C29.1963 119.252 30.6143 120.656 32.3635 120.656H44.7401C46.4893 120.656 47.9074 122.06 47.9074 123.792V134.864C47.9074 136.596 46.4893 138 44.7401 138H13.0677Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      <span className="ip-mark-text">
        <span className="ip-mark-prefix">Made with</span>
        <span className="ip-mark-brand">
          Instan<span className="ip-mark-accent">Page</span>
        </span>
      </span>
    </>
  );

  return (
    <>
      <style data-instanpage-mark-style="true">{MARK_PROTECTED_CSS}</style>
      {isEditor || variant === "contained" ? (
        <div
          role="note"
          data-instanpage-mark="true"
          data-variant={variant}
          data-locked="true"
          aria-label="Made with InstanPage — Mark Paket Free"
          title="Mark InstanPage (Paket Free). Upgrade ke paket berbayar untuk menghilangkan mark ini."
          className={className}
          style={baseInlineStyle}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {innerContent}
        </div>
      ) : (
        <a
          href={brandUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-instanpage-mark="true"
          data-variant={variant}
          aria-label="Made with InstanPage"
          title="Dibuat dengan InstanPage"
          className={className}
          style={baseInlineStyle}
        >
          {innerContent}
        </a>
      )}
    </>
  );
}

export default InstanPageMark;
