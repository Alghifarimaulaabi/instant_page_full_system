// geoip-lite di-import secara lazy agar tidak crash di Vercel serverless.
// Di Vercel, GeoIP resolution dilakukan via x-vercel-ip-* headers (lihat resolveGeoLocation).
// geoip-lite hanya digunakan sebagai fallback di lingkungan server tradisional (Docker/VPS).
let geoip: typeof import("geoip-lite") | null = null;
if (!process.env.VERCEL) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    geoip = require("geoip-lite");
  } catch {
    // geoip-lite tidak tersedia — fallback ke CDN headers
    geoip = null;
  }
}

export interface GeoLocation {
  country: string | null;      // ISO 2-letter (e.g. "ID", "US")
  countryName: string | null;  // e.g. "Indonesia", "United States"
  region: string | null;       // e.g. "DKI Jakarta", "Jawa Barat"
  city: string | null;         // e.g. "Jakarta", "Bandung", "Surabaya"
}

export interface IGeoIpProvider {
  lookup(ip: string): GeoLocation;
}

// Indonesia Province Code Mapping
const INDONESIA_REGION_MAP: Record<string, string> = {
  JK: "DKI Jakarta",
  JB: "Jawa Barat",
  JI: "Jawa Timur",
  JT: "Jawa Tengah",
  BT: "Banten",
  YO: "DI Yogyakarta",
  BA: "Bali",
  SU: "Sumatera Utara",
  SB: "Sumatera Barat",
  SS: "Sumatera Selatan",
  RI: "Riau",
  KR: "Kepulauan Riau",
  JA: "Jambi",
  BE: "Bengkulu",
  LA: "Lampung",
  AC: "Aceh",
  KB: "Kalimantan Barat",
  KT: "Kalimantan Tengah",
  KS: "Kalimantan Selatan",
  KI: "Kalimantan Timur",
  KU: "Kalimantan Utara",
  SA: "Sulawesi Utara",
  ST: "Sulawesi Tengah",
  SN: "Sulawesi Selatan",
  SG: "Sulawesi Tenggara",
  GO: "Gorontalo",
  SR: "Sulawesi Barat",
  MA: "Maluku",
  MU: "Maluku Utara",
  PA: "Papua",
  PB: "Papua Barat",
};

/**
 * Default offline GeoIP Provider using geoip-lite
 */
export class GeoIpLiteProvider implements IGeoIpProvider {
  lookup(ip: string): GeoLocation {
    if (!ip || isPrivateOrLocalIp(ip)) {
      return {
        country: null,
        countryName: null,
        region: null,
        city: null,
      };
    }

    // geoip-lite tidak tersedia di Vercel serverless
    if (!geoip) {
      return { country: null, countryName: null, region: null, city: null };
    }

    try {
      const geo = geoip.lookup(ip);
      if (!geo) {
        return {
          country: null,
          countryName: null,
          region: null,
          city: null,
        };
      }

      const country = geo.country || null;
      let countryName: string | null = null;
      if (country) {
        countryName = getCountryDisplayName(country);
      }

      let region: string | null = null;
      if (geo.region) {
        if (country === "ID" && INDONESIA_REGION_MAP[geo.region]) {
          region = INDONESIA_REGION_MAP[geo.region];
        } else {
          region = geo.region;
        }
      }

      const city = geo.city || null;

      return {
        country,
        countryName,
        region,
        city,
      };
    } catch (e) {
      console.warn("[GEOIP_LOOKUP_ERROR]", e);
      return {
        country: null,
        countryName: null,
        region: null,
        city: null,
      };
    }
  }
}

// Active singleton provider (allows plugging in other providers like MaxMind API if needed)
let activeProvider: IGeoIpProvider = new GeoIpLiteProvider();

export function setGeoIpProvider(provider: IGeoIpProvider) {
  activeProvider = provider;
}

/**
 * Resolves location using Proxy/CDN headers if available (Cloudflare/Vercel),
 * falling back to active GeoIP provider.
 */
export function resolveGeoLocation(
  ip: string,
  headers?: Headers | Record<string, string | string[] | undefined>
): GeoLocation {
  // 1. Check CDN / Edge Proxy headers first
  if (headers) {
    const getHeader = (key: string): string | null => {
      if (typeof (headers as Headers).get === "function") {
        return (headers as Headers).get(key);
      }
      const headerMap = headers as Record<string, string | string[] | undefined>;
      const val = headerMap[key.toLowerCase()] || headerMap[key];
      if (Array.isArray(val)) return val[0] || null;
      return typeof val === "string" ? val : null;
    };

    const cfCountry = getHeader("cf-ipcountry");
    const vercelCountry = getHeader("x-vercel-ip-country");
    const country = (cfCountry || vercelCountry || "").trim().toUpperCase() || null;

    if (country && country !== "XX" && country !== "T1") {
      const countryName = getCountryDisplayName(country);
      const regionCode = (getHeader("x-vercel-ip-country-region") || getHeader("cf-region") || "").trim();
      let region: string | null = null;
      if (regionCode) {
        region = (country === "ID" && INDONESIA_REGION_MAP[regionCode]) ? INDONESIA_REGION_MAP[regionCode] : regionCode;
      }

      const city = (getHeader("x-vercel-ip-city") || getHeader("cf-ipcity") || "").trim() || null;

      return {
        country,
        countryName,
        region,
        city: city ? decodeURIComponent(city) : null,
      };
    }
  }

  // 2. Fallback to active GeoIP provider lookup
  return activeProvider.lookup(ip);
}

export function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip) return true;
  const cleanIp = ip.trim();
  if (
    cleanIp === "127.0.0.1" ||
    cleanIp === "::1" ||
    cleanIp === "localhost" ||
    cleanIp.startsWith("10.") ||
    cleanIp.startsWith("192.168.") ||
    cleanIp.startsWith("172.16.") ||
    cleanIp.startsWith("172.17.") ||
    cleanIp.startsWith("172.18.") ||
    cleanIp.startsWith("172.19.") ||
    cleanIp.startsWith("172.2") ||
    cleanIp.startsWith("172.3") ||
    cleanIp.startsWith("fc00:") ||
    cleanIp.startsWith("fe80:")
  ) {
    return true;
  }
  return false;
}

export function getCountryDisplayName(countryCode: string): string {
  try {
    const displayNames = new Intl.DisplayNames(["id", "en"], { type: "region" });
    return displayNames.of(countryCode) || countryCode;
  } catch {
    const fallbackMap: Record<string, string> = {
      ID: "Indonesia",
      US: "Amerika Serikat",
      SG: "Singapura",
      MY: "Malaysia",
      AU: "Australia",
      GB: "Inggris",
      JP: "Jepang",
      DE: "Jerman",
      NL: "Belanda",
      IN: "India",
      CN: "Tiongkok",
    };
    return fallbackMap[countryCode] || countryCode;
  }
}
