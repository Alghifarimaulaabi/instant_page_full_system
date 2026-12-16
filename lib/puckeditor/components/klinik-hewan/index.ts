import type { Config } from "@puckeditor/core";

import { contactComponents } from "./Contact";
import { doctorsComponents } from "./Doctors";
import { footerComponents } from "./Footer";
import { headerComponents } from "./Header";
import { heroComponents } from "./Hero";
import { reviewsComponents } from "./Reviews";
import { servicesComponents } from "./Services";
import { whyUsComponents } from "./WhyUs";

export const klinikHewanSections: Config["components"] = {
  ...contactComponents,
  ...doctorsComponents,
  ...footerComponents,
  ...headerComponents,
  ...heroComponents,
  ...reviewsComponents,
  ...servicesComponents,
  ...whyUsComponents,
};

const prefixKeys = (obj: Config["components"], prefix: string): Config["components"] => {
  const result: Config["components"] = {};
  for (const key in obj) {
    result[`${prefix}${key}`] = obj[key];
  }
  return result;
};

export const klinikHewanComponents: Config["components"] =
  prefixKeys(klinikHewanSections, "KlinikHewan_") as Config["components"];

export const klinikHewanKeys = Object.keys(klinikHewanComponents);
