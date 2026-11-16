const ALLOWED_HTML_TAG_REGEX = /(<\/?(?:b|strong|i|em|u)>|<br\s*\/?>)/gi;
const SAFE_RASTER_DATA_IMAGE_REGEX =
  /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=]+$/i;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sanitizes limited inline HTML fields (e.g., discountHtml, titleHtml)
 * to allow only bare <br>, <b>, <strong>, <i>, <em>, <u> tags without attributes.
 */
export function sanitizeInlineHtml(value: unknown): string {
  if (typeof value !== "string") return "";
  const parts = value.split(ALLOWED_HTML_TAG_REGEX);
  return parts
    .map((part) => {
      if (/^<br\s*\/?>$/i.test(part)) {
        return "<br />";
      }
      if (/^<\/?(?:b|strong|i|em|u)>$/i.test(part)) {
        return part.toLowerCase();
      }
      return escapeHtml(part);
    })
    .join("");
}

/**
 * Sanitizes user-supplied href values to block javascript:, vbscript:, data:, etc.
 * Preserves empty strings when emptyFallback is "" so conditional UI checks remain intact.
 */
export function sanitizeHref(value: unknown, fallback = "#"): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed) return "";

  const normalized = trimmed.replace(/[\u0000-\u001f\u007f\s]+/g, "");
  if (
    normalized.startsWith("#") ||
    (normalized.startsWith("/") && !normalized.startsWith("//"))
  ) {
    return trimmed;
  }

  const colonIdx = normalized.indexOf(":");
  const slashIdx = normalized.indexOf("/");
  const queryIdx = normalized.indexOf("?");
  const hashIdx = normalized.indexOf("#");

  // Relative path with no scheme delimiter before path/query/fragment
  if (
    colonIdx === -1 ||
    (slashIdx !== -1 && colonIdx > slashIdx) ||
    (queryIdx !== -1 && colonIdx > queryIdx) ||
    (hashIdx !== -1 && colonIdx > hashIdx)
  ) {
    return normalized.startsWith("//") ? fallback : trimmed;
  }

  const scheme = normalized.slice(0, colonIdx).toLowerCase();
  if (scheme === "http" || scheme === "https" || scheme === "mailto" || scheme === "tel") {
    return trimmed;
  }

  return fallback;
}

/**
 * Sanitizes image/media URLs to allow relative paths, http(s), and safe raster data URIs.
 */
export function sanitizeMediaUrl(value: unknown, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed) return "";

  const normalized = trimmed.replace(/[\u0000-\u001f\u007f\s]+/g, "");
  if (normalized.startsWith("/") && !normalized.startsWith("//")) {
    return trimmed;
  }

  if (/^https?:\/\//i.test(normalized)) {
    return trimmed;
  }

  if (SAFE_RASTER_DATA_IMAGE_REGEX.test(normalized)) {
    return trimmed;
  }

  return fallback;
}

function isHtmlPropKey(key: string): boolean {
  return /html$/i.test(key);
}

function isMediaPropKey(key: string): boolean {
  return /(?:^src$|imgsrc$|imageurl$|image$|img$|avatar$|avatarurl$|logo$|logourl$|cover$|thumbnail$|poster$)/i.test(
    key
  );
}

function isHrefPropKey(key: string): boolean {
  return /^(?:href|.*href|.*url|.*link)$/i.test(key);
}

function sanitizePropValue(key: string, value: unknown): unknown {
  if (typeof value === "string") {
    if (isHtmlPropKey(key)) {
      return sanitizeInlineHtml(value);
    }
    if (isMediaPropKey(key)) {
      return sanitizeMediaUrl(value, "");
    }
    if (isHrefPropKey(key)) {
      return sanitizeHref(value, "#");
    }
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeUnknown(item));
  }

  if (value && typeof value === "object") {
    return sanitizeObjectRecord(value as Record<string, unknown>);
  }

  return value;
}

function sanitizeObjectRecord(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    result[k] = sanitizePropValue(k, v);
  }
  return result;
}

function sanitizeUnknown(val: unknown): unknown {
  if (Array.isArray(val)) {
    return val.map((item) => sanitizeUnknown(item));
  }
  if (val && typeof val === "object") {
    return sanitizeObjectRecord(val as Record<string, unknown>);
  }
  return val;
}

/**
 * Recursively sanitizes Puck editor/published data (content, zones, and root props)
 * against Stored XSS via HTML fields, javascript: hrefs, and unsafe media URLs.
 */
export function sanitizePuckData<T>(data: T): T {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return data;
  }

  const record = data as Record<string, unknown>;
  const sanitized: Record<string, unknown> = { ...record };

  if (record.root && typeof record.root === "object" && !Array.isArray(record.root)) {
    const rootObj = record.root as Record<string, unknown>;
    sanitized.root = {
      ...rootObj,
      ...(rootObj.props && typeof rootObj.props === "object" && !Array.isArray(rootObj.props)
        ? { props: sanitizeObjectRecord(rootObj.props as Record<string, unknown>) }
        : {}),
    };
  }

  if (Array.isArray(record.content)) {
    sanitized.content = record.content.map((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return item;
      const block = item as Record<string, unknown>;
      return {
        ...block,
        ...(block.props && typeof block.props === "object" && !Array.isArray(block.props)
          ? { props: sanitizeObjectRecord(block.props as Record<string, unknown>) }
          : {}),
      };
    });
  }

  if (record.zones && typeof record.zones === "object" && !Array.isArray(record.zones)) {
    const zonesObj = record.zones as Record<string, unknown>;
    const cleanZones: Record<string, unknown> = {};
    for (const [zoneKey, zoneBlocks] of Object.entries(zonesObj)) {
      if (Array.isArray(zoneBlocks)) {
        cleanZones[zoneKey] = zoneBlocks.map((item) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) return item;
          const block = item as Record<string, unknown>;
          return {
            ...block,
            ...(block.props && typeof block.props === "object" && !Array.isArray(block.props)
              ? { props: sanitizeObjectRecord(block.props as Record<string, unknown>) }
              : {}),
          };
        });
      } else {
        cleanZones[zoneKey] = zoneBlocks;
      }
    }
    sanitized.zones = cleanZones;
  }

  return sanitized as T;
}
