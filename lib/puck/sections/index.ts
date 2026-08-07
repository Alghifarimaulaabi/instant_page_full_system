import type { Config } from "@puckeditor/core";

import { layoutSections } from "./layout";
import { heroSections } from "./hero";
import { aboutSections } from "./about";
import { servicesSections } from "./services";
import { whySections } from "./why";
import { doctorsSections } from "./doctors";
import { extrasSections } from "./extras";
import { atomicSections } from "./atomic";
import { formSections } from "./forms";

export * from "./layout";
export * from "./hero";
export * from "./about";
export * from "./services";
export * from "./why";
export * from "./doctors";
export * from "./extras";
export * from "./atomic";
export * from "./forms";

// Semua section digabung jadi satu Config["components"] siap pakai.
export const allSections: Config["components"] = {
  ...layoutSections,
  ...heroSections,
  ...aboutSections,
  ...servicesSections,
  ...whySections,
  ...doctorsSections,
  ...extrasSections,
  ...atomicSections,
  ...formSections,
};
