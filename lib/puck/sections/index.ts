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

// Petcare Template Imports
import { contactComponents as pcContact } from "./petcare/Contact";
import { doctorsComponents as pcDoctors } from "./petcare/Doctors";
import { footerComponents as pcFooter } from "./petcare/Footer";
import { headerComponents as pcHeader } from "./petcare/Header";
import { heroComponents as pcHero } from "./petcare/Hero";
import { reviewsComponents as pcReviews } from "./petcare/Reviews";
import { servicesComponents as pcServices } from "./petcare/Services";
import { whyUsComponents as pcWhyUs } from "./petcare/WhyUs";

// Vetcare Template Imports
import { aboutComponents as vcAbout } from "./vetcare/About";
import { doctorsComponents as vcDoctors } from "./vetcare/Doctors";
import { footerComponents as vcFooter } from "./vetcare/Footer";
import { galleryComponents as vcGallery } from "./vetcare/Gallery";
import { heroComponents as vcHero } from "./vetcare/Hero";
import { navbarComponents as vcNavbar } from "./vetcare/Navbar";

export const petcareSections = {
  ...pcContact,
  ...pcDoctors,
  ...pcFooter,
  ...pcHeader,
  ...pcHero,
  ...pcReviews,
  ...pcServices,
  ...pcWhyUs,
};

export const vetcareSections = {
  ...vcAbout,
  ...vcDoctors,
  ...vcFooter,
  ...vcGallery,
  ...vcHero,
  ...vcNavbar,
};

// Prefix function to prevent component key collisions
const prefixKeys = (obj: any, prefix: string) => {
  const newObj: any = {};
  for (const key in obj) {
    newObj[`${prefix}${key}`] = obj[key];
  }
  return newObj;
};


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
const petcarePrefixed = prefixKeys(petcareSections, "Petcare_");
const vetcarePrefixed = prefixKeys(vetcareSections, "Vetcare_");

export const petcareKeys = Object.keys(petcarePrefixed);
export const vetcareKeys = Object.keys(vetcarePrefixed);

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
  ...petcarePrefixed,
  ...vetcarePrefixed,
};

