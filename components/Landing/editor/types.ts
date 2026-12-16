import type { Data } from "@puckeditor/core";
import type { ThemeOverridesInput } from "@/lib/puckeditor/theme-utils";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export interface SeoDataState {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoOgImage: string;
  socialWhatsapp: string;
  socialInstagram: string;
}

export interface PuckEditorClientProps {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  status: string;
  slug: string;
  layoutId?: string | null;
  themeOverrides?: ThemeOverridesInput | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  showBrandingMark?: boolean;
  onSaveCompleted?: (updatedSite: Record<string, unknown>) => void;
}
