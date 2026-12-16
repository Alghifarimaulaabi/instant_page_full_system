import type { Config } from "@puckeditor/core";

import { aboutComponents } from "./About";
import { doctorsComponents } from "./Doctors";
import { footerComponents } from "./Footer";
import { galleryComponents } from "./Gallery";
import { heroComponents } from "./Hero";
import { navbarComponents } from "./Navbar";

export const vetcareSections: Config["components"] = {
  ...aboutComponents,
  ...doctorsComponents,
  ...footerComponents,
  ...galleryComponents,
  ...heroComponents,
  ...navbarComponents,
};

const prefixKeys = <T,>(obj: Record<string, T>, prefix: string): Record<string, T> => {
  const result: Record<string, T> = {};
  for (const key in obj) {
    result[`${prefix}${key}`] = obj[key];
  }
  return result;
};

export const vetcareComponents: Config["components"] =
  prefixKeys(vetcareSections, "Vetcare_") as Config["components"];

export const vetcareKeys = Object.keys(vetcareComponents);
