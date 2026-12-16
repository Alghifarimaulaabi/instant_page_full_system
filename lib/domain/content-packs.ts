import type { Data } from "@puckeditor/core";
import { config as puckConfig } from "@/lib/puckeditor/config";
import { getTemplateById } from "./templates";
import klinikHewanData from "@/lib/puckeditor/components/klinik-hewan/data.json";
import klinikGigiData from "@/lib/puckeditor/components/klinik-gigi/data.json";
import vetcareData from "@/lib/puckeditor/components/vetcare/data.json";
import smilecareData from "@/lib/puckeditor/components/klinik-gigi/smilecare/data.json";
import lumiereData from "@/lib/puckeditor/components/kuliner/lumiere/data.json";
import modeData from "@/lib/puckeditor/components/fashion/mode/data.json";
import readlyData from "@/lib/puckeditor/components/ebook/readly/data.json";
import webitalkData from "@/lib/puckeditor/components/webinar/webitalk/data.json";

function normalizeAssetUrls<T>(obj: T): T {
  if (!obj) return obj;
  if (typeof obj === "string") {
    if (obj.startsWith("assets/")) {
      return `/${obj}` as unknown as T;
    }
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => normalizeAssetUrls(item)) as unknown as T;
  }
  if (typeof obj === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      result[key] = normalizeAssetUrls(value);
    }
    return result as T;
  }
  return obj;
}

export function buildInitialPuckData(params: {
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  title: string;
  themeOverrides?: {
    layoutAlignment?: "left" | "center" | "right" | string;
    primary?: string;
    secondary?: string;
    background?: string;
    [key: string]: unknown;
  };
}): Data {
  let baseData: Data | null = null;

  if (params.layoutId === "petcare" || (params.businessTypeId === "klinik-hewan" && params.layoutId === "v1")) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(klinikHewanData)));
  } else if (params.layoutId === "vetcare" || (params.businessTypeId === "klinik-hewan" && params.layoutId === "v2")) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(vetcareData)));
  } else if (params.layoutId === "anabul" || (params.businessTypeId === "klinik-hewan" && params.layoutId === "v3")) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(klinikHewanData)));
    if (baseData && baseData.content) {
      baseData.content.splice(3, 0, {
        type: "CTASection",
        props: {
          id: `cta-emergency-${Date.now()}`,
          title: "Unit Gawat Darurat Hewan Siap 24 Jam",
          subtitle: "Dokter hewan jaga dan tim medis kami siap menangani anabul Anda kapan pun dibutuhkan tanpa antre lama.",
          btnText: "Hubungi Hotline Darurat WA",
          phone: "+62 812 3456 7890",
        },
      });
    }
  } else if (params.layoutId === "smilecare" || (params.businessTypeId === "klinik-gigi" && params.layoutId === "v2")) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(smilecareData)));
  } else if (params.layoutId === "lumiere" || (params.businessTypeId === "kuliner" && params.layoutId === "v1")) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(lumiereData)));
  } else if (
    params.layoutId === "mode" ||
    params.layoutId === "fashion" ||
    (params.businessTypeId === "fashion" &&
      (params.layoutId === "v1" || params.layoutId === "fashion-v1" || params.layoutId === "mode"))
  ) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(modeData)));
  } else if (
    params.layoutId === "readly" ||
    params.layoutId === "ebook" ||
    params.layoutId === "ebook-promo" ||
    (params.businessTypeId === "ebook" &&
      (params.layoutId === "v1" || params.layoutId === "ebook-v1" || params.layoutId === "readly"))
  ) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(readlyData)));
  } else if (
    params.layoutId === "webitalk" ||
    params.layoutId === "webinar" ||
    params.layoutId === "webinar-v1" ||
    params.layoutId === "webinar-conversion" ||
    (params.businessTypeId === "webinar" &&
      (params.layoutId === "v1" || params.layoutId === "webinar-v1" || params.layoutId === "webitalk"))
  ) {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(webitalkData)));
  } else if (params.businessTypeId === "klinik-gigi" || params.layoutId === "classic" || params.layoutId === "klinik-gigi") {
    baseData = normalizeAssetUrls(JSON.parse(JSON.stringify(klinikGigiData)));
  }

  if (baseData && baseData.content && baseData.content.length > 0) {
    baseData.root = {
      props: {
        ...(baseData.root?.props || {}),
        title: params.title || baseData.root?.props?.title || "Situs Saya",
        ...(params.themeOverrides?.primary ? { primaryColor: params.themeOverrides.primary } : {}),
        ...(params.themeOverrides?.secondary ? { secondaryColor: params.themeOverrides.secondary } : {}),
        ...(params.themeOverrides?.background
          ? {
              bgColor: params.themeOverrides.background,
              backgroundColor: params.themeOverrides.background,
            }
          : {}),
        ...(params.themeOverrides?.text || params.themeOverrides?.heading
          ? { textColor: params.themeOverrides.heading || params.themeOverrides.text }
          : {}),
        ...(params.themeOverrides?.bodyText || params.themeOverrides?.bodyTextColor
          ? { bodyTextColor: params.themeOverrides.bodyTextColor || params.themeOverrides.bodyText }
          : {}),
      },
    };

    const alignment = params.themeOverrides?.layoutAlignment;
    if (alignment) {
      baseData.content = baseData.content.map((item) => {
        if (
          item.type === "KlinikGigiHero" ||
          item.type === "KlinikHewan_HeroSplit" ||
          item.type === "HeroSection" ||
          item.type === "HeroSplit" ||
          item.type === "HeroSlider" ||
          item.type === "Vetcare_HeroSlider" ||
          item.type === "Vetcare_HeroSection" ||
          item.type === "Smilecare_Hero" ||
          item.type === "Lumiere_Hero" ||
          item.type === "Mode_Hero" ||
          item.type === "Readly_Hero" ||
          item.type === "Webitalk_Hero"
        ) {
          return {
            ...item,
            props: {
              ...item.props,
              imagePosition: alignment,
              layoutAlignment: alignment,
              textAlign: alignment === "center" ? "center" : alignment === "right" ? "right" : "left",
            },
          };
        }
        return item;
      });
    }

    return baseData;
  }

  const template = getTemplateById(params.layoutId);
  const sections = template?.sections || ["Header", "HeroSection", "CTASection", "FooterSection"];

  const content = sections.map((sectionType, i) => {
    const componentDef = puckConfig.components?.[sectionType];
    return {
      type: sectionType,
      props: {
        ...(componentDef?.defaultProps || {}),
        id: `${sectionType.toLowerCase()}-${i}-${Date.now()}`,
      },
    };
  });

  return {
    content,
    root: { props: { title: params.title || "Situs Saya" } },
    zones: {},
  };
}