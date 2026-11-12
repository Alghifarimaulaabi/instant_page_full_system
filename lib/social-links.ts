/**
 * Shared utilities for normalizing, formatting, building, and resolving
 * WhatsApp and Instagram links across Editor, Dashboard Modals, API, and Published Sites.
 */

const INVALID_HREFS = new Set(["", "#", "about:blank", "javascript:void(0)"]);

/**
 * Extracts raw phone parameter or path from pasted WhatsApp links,
 * otherwise returns trimmed string.
 */
function extractWhatsAppRawInput(val: string): string {
  const trimmed = val.trim();
  if (!trimmed) return "";

  if (/wa\.me\/|whatsapp\.com\/send/i.test(trimmed)) {
    try {
      const normalizedProto = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      const url = new URL(normalizedProto);
      const phoneParam = url.searchParams.get("phone");
      if (phoneParam) return phoneParam;

      const pathSeg = url.pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
      if (pathSeg) return pathSeg;
    } catch {
      const phoneMatch = trimmed.match(/[?&]phone=([+\d\s-]+)/i);
      if (phoneMatch?.[1]) return phoneMatch[1];

      const pathMatch = trimmed.match(/wa\.me\/([+\d]+)/i);
      if (pathMatch?.[1]) return pathMatch[1];
    }
  }

  return trimmed;
}

/**
 * Normalizes any WhatsApp number or wa.me link into canonical digits starting with `62`
 * (when Indonesian format `08...`, `8...`, `62...`, `+62...`, or `6208...` is supplied).
 * Returns empty string if no digits remain.
 */
export function normalizeWhatsAppDigits(val?: string | null): string {
  if (!val) return "";
  const raw = extractWhatsAppRawInput(val);
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }
  if (!digits) return "";

  if (digits.startsWith("62")) {
    // Handle malformed "+62 0812..." -> "62812..."
    digits = digits.replace(/^620+/, "62");
    return digits.length > 2 ? digits : "";
  }

  if (digits.startsWith("0")) {
    digits = digits.replace(/^0+/, "");
    return digits ? `62${digits}` : "";
  }

  if (digits.startsWith("8")) {
    return `62${digits}`;
  }

  return digits;
}

/**
 * Returns local display digits suitable for an input rendered next to a fixed `+62` prefix.
 * Example: "+62 0812-3456-7890" -> "81234567890".
 */
export function cleanWhatsAppDisplayNumber(val?: string | null): string {
  if (!val) return "";
  const raw = extractWhatsAppRawInput(val);
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";

  if (digits.startsWith("62")) {
    digits = digits.slice(2);
  }
  while (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

/**
 * Formats a WhatsApp number cleanly for human reading on published footers/contacts.
 * Example: "6281234567890" -> "+62 812-3456-7890".
 */
export function formatWhatsAppDisplay(val?: string | null): string {
  const digits = normalizeWhatsAppDigits(val);
  if (!digits) return "";

  if (digits.startsWith("62") && digits.length >= 9) {
    const local = digits.slice(2);
    const p1 = local.slice(0, 3);
    const p2 = local.slice(3, 7);
    const p3 = local.slice(7);
    const grouped = [p1, p2, p3].filter(Boolean).join("-");
    return `+62 ${grouped}`;
  }

  return `+${digits}`;
}

/**
 * Extracts decoded `?text=` prefill message from an existing WhatsApp href if present.
 */
export function extractWhatsAppPrefillText(href?: string | null): string | undefined {
  if (!href) return undefined;
  try {
    const normalizedProto = /^https?:\/\//i.test(href) ? href : `https://wa.me/${href}`;
    const url = new URL(normalizedProto);
    const text = url.searchParams.get("text");
    return text && text.trim() ? text.trim() : undefined;
  } catch {
    const match = href.match(/[?&]text=([^&#]+)/i);
    if (!match?.[1]) return undefined;
    try {
      const decoded = decodeURIComponent(match[1].replace(/\+/g, " ")).trim();
      return decoded || undefined;
    } catch {
      return undefined;
    }
  }
}

/**
 * Builds a complete `https://wa.me/...` URL (with optional `?text=...` query param).
 */
export function buildWhatsAppUrl(
  val?: string | null,
  prefillText?: string | null
): string {
  const digits = normalizeWhatsAppDigits(val);
  if (!digits) return "";
  const base = `https://wa.me/${digits}`;
  if (prefillText && prefillText.trim()) {
    return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
  }
  return base;
}

/**
 * Cleans an Instagram username or pasted URL into a canonical handle without `@`.
 * Returns empty string if no valid handle characters exist.
 */
export function cleanInstagramUsername(val?: string | null): string {
  if (!val) return "";
  let raw = val.trim();
  if (!raw) return "";

  if (/instagram\.com|instagr\.am/i.test(raw)) {
    try {
      const normalizedProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      const url = new URL(normalizedProto);
      const segments = url.pathname
        .split("/")
        .map((s) => s.trim())
        .filter(Boolean);
      const first = segments[0] || "";
      raw = first.replace(/^@+/, "");
    } catch {
      const match = raw.match(/(?:instagram\.com|instagr\.am)\/([^/?#]+)/i);
      if (match?.[1]) {
        raw = match[1].replace(/^@+/, "");
      }
    }
  }

  raw = raw.replace(/^@+/, "").split(/[/?#\s]/)[0] || "";
  return raw.replace(/[^a-zA-Z0-9._]/g, "");
}

/**
 * Gentle normalization for controlled Instagram input while user types or pastes URLs.
 */
export function normalizeInstagramInput(val: string): string {
  if (!val) return "";
  if (/instagram\.com|instagr\.am/i.test(val)) {
    return cleanInstagramUsername(val);
  }
  return val.replace(/^@+/, "").replace(/[^a-zA-Z0-9._]/g, "");
}

/**
 * Builds a complete `https://instagram.com/<handle>` URL.
 */
export function buildInstagramUrl(val?: string | null): string {
  const handle = cleanInstagramUsername(val);
  return handle ? `https://instagram.com/${handle}` : "";
}

/**
 * Resolves the effective WhatsApp href for a template component.
 * When `siteWhatsapp` is configured in site settings, it overrides template defaults
 * while preserving the template's contextual `prefillText` (or existing `?text=` message).
 */
export function resolveWhatsAppHref({
  siteWhatsapp,
  propPhone,
  propHref,
  fallbackPhone,
  prefillText,
}: {
  siteWhatsapp?: string | null;
  propPhone?: string | null;
  propHref?: string | null;
  fallbackPhone?: string | null;
  prefillText?: string | null;
}): string {
  const contextualMessage =
    prefillText !== undefined
      ? prefillText
      : extractWhatsAppPrefillText(propHref);

  const siteDigits = normalizeWhatsAppDigits(siteWhatsapp);
  if (siteDigits) {
    return buildWhatsAppUrl(siteDigits, contextualMessage);
  }

  if (propHref && !INVALID_HREFS.has(propHref.trim())) {
    return propHref;
  }

  const candidatePhone = propPhone || fallbackPhone;
  const fallbackUrl = buildWhatsAppUrl(candidatePhone, contextualMessage);
  return fallbackUrl || propHref || "#";
}

/**
 * Resolves the effective Instagram href for a template component.
 * When `siteInstagram` is configured in site settings, it overrides template defaults.
 */
export function resolveInstagramHref({
  siteInstagram,
  propHref,
  fallbackHref = "#",
}: {
  siteInstagram?: string | null;
  propHref?: string | null;
  fallbackHref?: string;
}): string {
  const siteUrl = buildInstagramUrl(siteInstagram);
  if (siteUrl) {
    return siteUrl;
  }
  if (propHref && !INVALID_HREFS.has(propHref.trim())) {
    return propHref;
  }
  return propHref || fallbackHref;
}

/**
 * Checks whether an href points to an external HTTP(S) URL.
 */
export function isExternalHttpUrl(href?: string | null): boolean {
  return Boolean(href && /^https?:\/\//i.test(href.trim()));
}
