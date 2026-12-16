import type { CustomField } from "@puckeditor/core";
import type { ReactElement } from "react";

/**
 * Returns a Puck `CustomField` config for image props.
 * The field uses `type: "custom"` so Puck delegates rendering to the
 * `ImageUploadField` component registered in `overrides.fieldTypes` inside
 * PuckEditorClient. In the Puck sidebar the user sees a thumbnail + upload
 * button; at public render time the URL stored in props is used as-is.
 */
export function imageField(label: string): CustomField<string> {
  return {
    type: "custom",
    label,
    render: () => null as unknown as ReactElement, // actual render injected via overrides.fieldTypes
  };
}

export interface ColorFieldOptions {
  label: string;
  description?: string;
  defaultValue?: string;
  category?: "primary" | "secondary" | "background" | "text" | string;
}

type ColorCustomField = CustomField<string> & {
  customType: "color";
  description?: string;
  defaultValue?: string;
  category?: string;
};

/**
 * Returns a Puck `CustomField` config for color props.
 * Delegates rendering to `ColorPickerField` registered in `overrides.fieldTypes`
 * inside PuckEditorClient, with full support for visual swatch, native picker,
 * hex input, curated category presets, and reset to default.
 */
export function colorField(options: ColorFieldOptions): CustomField<string> {
  const field: ColorCustomField = {
    type: "custom",
    label: options.label,
    customType: "color",
    description: options.description,
    defaultValue: options.defaultValue,
    category: options.category,
    render: () => null as unknown as ReactElement, // actual render injected via overrides.fieldTypes
  };
  return field;
}
