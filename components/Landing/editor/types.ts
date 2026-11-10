import type { Data } from "@puckeditor/core";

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
  themeOverrides?: any;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  showBrandingMark?: boolean;
  onSaveCompleted?: (updatedSite: any) => void;
}
