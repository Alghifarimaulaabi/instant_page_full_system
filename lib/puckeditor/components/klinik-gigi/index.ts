import type { Config } from "@puckeditor/core";

import { heroComponents } from "./Hero";
import { servicesComponents } from "./Services";
import { doctorsComponents } from "./Doctors";
import { footerComponents } from "./Footer";

export const klinikGigiSections: Config["components"] = {
  ...heroComponents,
  ...servicesComponents,
  ...doctorsComponents,
  ...footerComponents,
};

// Catatan: komponen Klinik Gigi sudah di-ekspor dengan nama KlinikGigi* dari masing-masing file
// prefix disini hanya sebagai konvensi sehingga semua template konsisten
export const klinikGigiComponents: Config["components"] = klinikGigiSections;

export const klinikGigiKeys = Object.keys(klinikGigiComponents);
