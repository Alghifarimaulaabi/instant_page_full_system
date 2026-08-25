import type { Config } from "@puckeditor/core";

export { layoutSections } from "./layout";
export { heroSections } from "./hero";
export { aboutSections } from "./about";
export { servicesSections } from "./services";
export { whySections } from "./why";
export { doctorsSections } from "./doctors";
export { extrasSections } from "./extras";
export { atomicSections } from "./atomic";
export { formSections } from "./forms";

import { layoutSections } from "./layout";
import { heroSections } from "./hero";
import { aboutSections } from "./about";
import { servicesSections } from "./services";
import { whySections } from "./why";
import { doctorsSections } from "./doctors";
import { extrasSections } from "./extras";
import { atomicSections } from "./atomic";
import { formSections } from "./forms";

export const sharedComponents: Config["components"] = {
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

