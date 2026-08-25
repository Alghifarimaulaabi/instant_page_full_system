export interface TrafficSourceMeta {
  key: string;
  name: string;
  color: string;
}

export interface DetectTrafficSourceInput {
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  currentHost?: string | null;
}

export interface DetectedTrafficSource {
  source: string;
  sourceDomain: string | null;
  displayName: string;
  color: string;
}

const SOURCE_METADATA: Record<string, TrafficSourceMeta> = {
  google: { key: "google", name: "Google Search (Organik)", color: "#10b981" },
  direct: { key: "direct", name: "Direct / Tautan Langsung", color: "#3b82f6" },
  instagram: { key: "instagram", name: "Instagram", color: "#ec4899" },
  whatsapp: { key: "whatsapp", name: "WhatsApp / Chat", color: "#22c55e" },
  tiktok: { key: "tiktok", name: "TikTok", color: "#a855f7" },
  facebook: { key: "facebook", name: "Facebook", color: "#1877f2" },
  youtube: { key: "youtube", name: "YouTube", color: "#ef4444" },
  twitter: { key: "twitter", name: "X (Twitter)", color: "#0ea5e9" },
  linkedin: { key: "linkedin", name: "LinkedIn", color: "#0284c7" },
  pinterest: { key: "pinterest", name: "Pinterest", color: "#e60023" },
  threads: { key: "threads", name: "Threads", color: "#6366f1" },
  telegram: { key: "telegram", name: "Telegram", color: "#229ed9" },
  other: { key: "other", name: "Lainnya / Referral", color: "#64748b" },
};

const UTM_SOURCE_MAP: Record<string, string> = {
  google: "google",
  googleads: "google",
  google_ads: "google",
  adwords: "google",
  ig: "instagram",
  instagram: "instagram",
  insta: "instagram",
  tiktok: "tiktok",
  tt: "tiktok",
  fb: "facebook",
  facebook: "facebook",
  meta: "facebook",
  wa: "whatsapp",
  whatsapp: "whatsapp",
  yt: "youtube",
  youtube: "youtube",
  tw: "twitter",
  twitter: "twitter",
  x: "twitter",
  linkedin: "linkedin",
  pinterest: "pinterest",
  threads: "threads",
  telegram: "telegram",
  tg: "telegram",
  direct: "direct",
};

const REFERRER_DOMAIN_RULES: Array<{ match: (domain: string) => boolean; key: string }> = [
  { match: (d) => d.includes("google."), key: "google" },
  { match: (d) => d.includes("instagram.com") || d.endsWith("l.instagram.com"), key: "instagram" },
  { match: (d) => d.includes("tiktok.com") || d.includes("bytedance"), key: "tiktok" },
  { match: (d) => d.includes("facebook.com") || d.includes("fb.com") || d.includes("fb.me") || d.includes("l.facebook.com"), key: "facebook" },
  { match: (d) => d.includes("whatsapp.com") || d.includes("wa.me") || d.includes("web.whatsapp.com"), key: "whatsapp" },
  { match: (d) => d.includes("youtube.com") || d.includes("youtu.be"), key: "youtube" },
  { match: (d) => d.includes("twitter.com") || d.includes("x.com") || d.includes("t.co"), key: "twitter" },
  { match: (d) => d.includes("linkedin.com") || d.includes("lnkd.in"), key: "linkedin" },
  { match: (d) => d.includes("pinterest.com") || d.includes("pin.it"), key: "pinterest" },
  { match: (d) => d.includes("threads.net"), key: "threads" },
  { match: (d) => d.includes("telegram.org") || d.includes("t.me"), key: "telegram" },
  { match: (d) => d.includes("bing.com") || d.includes("yahoo.") || d.includes("duckduckgo.com") || d.includes("yandex."), key: "google" },
];

/**
 * Normalizes and detects traffic source based on Priority:
 * 1. utm_source (if available)
 * 2. document.referrer (if present)
 * 3. Direct (if empty or same host)
 */
export function detectTrafficSource(input: DetectTrafficSourceInput): DetectedTrafficSource {
  const { utmSource, referrer, currentHost } = input;

  // 1. Priority 1: UTM Source
  if (utmSource && typeof utmSource === "string" && utmSource.trim() !== "") {
    const cleanUtm = utmSource.trim().toLowerCase();
    const mappedKey = UTM_SOURCE_MAP[cleanUtm] || cleanUtm;
    const meta = SOURCE_METADATA[mappedKey] || {
      key: mappedKey,
      name: formatCustomSourceName(cleanUtm),
      color: "#8b5cf6",
    };

    return {
      source: meta.key,
      sourceDomain: null,
      displayName: meta.name,
      color: meta.color,
    };
  }

  // 2. Priority 2: document.referrer
  if (referrer && typeof referrer === "string" && referrer.trim() !== "") {
    try {
      const url = new URL(referrer.startsWith("http") ? referrer : `https://${referrer}`);
      const domain = url.hostname.toLowerCase();

      // Check if referrer is internal / same host
      if (currentHost && (domain === currentHost || domain.endsWith(`.${currentHost}`))) {
        const directMeta = SOURCE_METADATA.direct;
        return {
          source: directMeta.key,
          sourceDomain: domain,
          displayName: directMeta.name,
          color: directMeta.color,
        };
      }

      // Check known rules
      for (const rule of REFERRER_DOMAIN_RULES) {
        if (rule.match(domain)) {
          const meta = SOURCE_METADATA[rule.key];
          return {
            source: meta.key,
            sourceDomain: domain,
            displayName: meta.name,
            color: meta.color,
          };
        }
      }

      // External referral domain
      return {
        source: "other",
        sourceDomain: domain,
        displayName: `${domain} (Referral)`,
        color: SOURCE_METADATA.other.color,
      };
    } catch {
      // Invalid URL format in referrer
    }
  }

  // 3. Priority 3: Direct
  const directMeta = SOURCE_METADATA.direct;
  return {
    source: directMeta.key,
    sourceDomain: null,
    displayName: directMeta.name,
    color: directMeta.color,
  };
}

/**
 * Returns metadata for a source key
 */
export function getTrafficSourceMeta(key: string, domain?: string | null): TrafficSourceMeta {
  const existing = SOURCE_METADATA[key.toLowerCase()];
  if (existing) return existing;

  if (domain) {
    return {
      key,
      name: `${domain} (Referral)`,
      color: "#64748b",
    };
  }

  return {
    key,
    name: formatCustomSourceName(key),
    color: "#8b5cf6",
  };
}

function formatCustomSourceName(key: string): string {
  if (!key) return "Lainnya";
  return key
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
