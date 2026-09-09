// @ts-nocheck
import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./Navbar";
import { heroComponents } from "./Hero";
import { statsComponents } from "./Stats";
import { aboutComponents } from "./About";
import { whatYouLearnComponents } from "./WhatYouLearn";
import { speakersComponents } from "./Speakers";
import { agendaComponents } from "./Agenda";
import { benefitsComponents } from "./Benefits";
import { testimonialsComponents } from "./Testimonials";
import { pricingComponents } from "./Pricing";
import { faqComponents } from "./Faq";
import { finalCtaComponents } from "./FinalCta";
import { footerComponents } from "./Footer";
import { floatingWhatsAppComponents } from "./FloatingWhatsApp";

export const webitalkSections: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...statsComponents,
  ...aboutComponents,
  ...whatYouLearnComponents,
  ...speakersComponents,
  ...agendaComponents,
  ...benefitsComponents,
  ...testimonialsComponents,
  ...pricingComponents,
  ...faqComponents,
  ...finalCtaComponents,
  ...footerComponents,
  ...floatingWhatsAppComponents,
};

export const webitalkComponents: Config["components"] = webitalkSections;
export const webitalkKeys = Object.keys(webitalkComponents);
