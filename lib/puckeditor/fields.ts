import type { CustomField } from "@puckeditor/core";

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
    render: () => null as any, // actual render injected via overrides.fieldTypes
  };
}
