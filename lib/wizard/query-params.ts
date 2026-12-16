export type WizardLayoutAlignment = "left" | "center" | "right";

export interface WizardQuerySelection {
  businessType: string;
  selectedVersionId: string;
  selectedPresetId: string;
  selectedLayoutAlignment: WizardLayoutAlignment;
}

const VALID_BUSINESS_TYPES = [
  "klinik-hewan",
  "klinik-gigi",
  "kuliner",
  "fashion",
  "ebook",
  "webinar",
] as const;

export function parseWizardQueryParams(
  searchParams: Pick<URLSearchParams, "get">
): Partial<WizardQuerySelection> {
  const result: Partial<WizardQuerySelection> = {};

  const typeParam = searchParams.get("type") || searchParams.get("niche");
  const templateParam = searchParams.get("template");
  const layoutParam = searchParams.get("layout");

  if (
    typeParam &&
    (VALID_BUSINESS_TYPES as readonly string[]).includes(typeParam)
  ) {
    result.businessType = typeParam;
    if (typeParam === "kuliner") {
      result.selectedVersionId = "kuliner-v1";
      result.selectedPresetId = "artisan-gold";
    } else if (typeParam === "fashion") {
      result.selectedVersionId = "fashion-v1";
      result.selectedPresetId = "editorial-camel";
    } else if (typeParam === "ebook") {
      result.selectedVersionId = "ebook-v1";
      result.selectedPresetId = "modern-indigo";
    } else if (typeParam === "webinar") {
      result.selectedVersionId = "webinar-v1";
      result.selectedPresetId = "ocean-blue";
    } else if (typeParam === "klinik-gigi") {
      result.selectedVersionId = "v1";
      result.selectedPresetId = "emerald-fresh";
    } else {
      result.selectedVersionId = "v1";
      result.selectedPresetId = "warm-terracotta";
    }
  }

  if (templateParam === "vetcare") {
    result.businessType = "klinik-hewan";
    result.selectedVersionId = "v2";
    result.selectedPresetId = "warm-terracotta";
  } else if (templateParam === "anabul") {
    result.businessType = "klinik-hewan";
    result.selectedVersionId = "v3";
    result.selectedPresetId = "warm-terracotta";
  } else if (templateParam === "petcare" || templateParam === "klinik-hewan") {
    result.businessType = "klinik-hewan";
    result.selectedVersionId = "v1";
    result.selectedPresetId = "warm-terracotta";
  } else if (templateParam === "smilecare") {
    result.businessType = "klinik-gigi";
    result.selectedVersionId = "v2";
    result.selectedPresetId = "emerald-fresh";
  } else if (
    templateParam === "lumiere" ||
    templateParam === "cafe" ||
    templateParam === "kuliner"
  ) {
    result.businessType = "kuliner";
    result.selectedVersionId = "kuliner-v1";
    result.selectedPresetId = "artisan-gold";
  } else if (
    templateParam === "mode" ||
    templateParam === "fashion" ||
    templateParam === "fashion-store"
  ) {
    result.businessType = "fashion";
    result.selectedVersionId = "fashion-v1";
    result.selectedPresetId = "editorial-camel";
  } else if (
    templateParam === "readly" ||
    templateParam === "ebook" ||
    templateParam === "ebook-sales"
  ) {
    result.businessType = "ebook";
    result.selectedVersionId = "ebook-v1";
    result.selectedPresetId = "modern-indigo";
  } else if (templateParam === "webitalk" || templateParam === "webinar") {
    result.businessType = "webinar";
    result.selectedVersionId = "webinar-v1";
    result.selectedPresetId = "ocean-blue";
  } else if (templateParam === "classic" || templateParam === "klinik-gigi") {
    result.businessType = "klinik-gigi";
    result.selectedVersionId = "v1";
    result.selectedPresetId = "emerald-fresh";
  }

  if (layoutParam === "left" || layoutParam === "center" || layoutParam === "right") {
    result.selectedLayoutAlignment = layoutParam;
  }

  return result;
}

export function getInitialWizardParams(
  searchParams: Pick<URLSearchParams, "get">
): WizardQuerySelection {
  return {
    businessType: "klinik-hewan",
    selectedVersionId: "v1",
    selectedPresetId: "warm-terracotta",
    selectedLayoutAlignment: "right",
    ...parseWizardQueryParams(searchParams),
  };
}
