// @ts-nocheck
import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./Navbar";
import { heroComponents } from "./Hero";
import { whyUsComponents } from "./WhyUs";
import { servicesComponents } from "./Services";
import { doctorsComponents } from "./Doctors";
import { testimonialsComponents } from "./Testimonials";
import { galleryComponents } from "./Gallery";
import { faqComponents } from "./Faq";
import { ctaBannerComponents } from "./CtaBanner";
import { footerComponents } from "./Footer";
import { floatingWhatsAppComponents } from "./FloatingWhatsApp";

export const smilecareSections: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...whyUsComponents,
  ...servicesComponents,
  ...doctorsComponents,
  ...testimonialsComponents,
  ...galleryComponents,
  ...faqComponents,
  ...ctaBannerComponents,
  ...footerComponents,
  ...floatingWhatsAppComponents,
};

export const smilecareComponents: Config["components"] = smilecareSections;

export const smilecareKeys = Object.keys(smilecareComponents);
