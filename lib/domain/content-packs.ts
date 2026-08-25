import type { Data } from "@puckeditor/core";
import { config as puckConfig } from "@/lib/puckeditor/config";
import { getTemplateById } from "./templates";

export function buildInitialPuckData(params: {
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  title: string;
}): Data {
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