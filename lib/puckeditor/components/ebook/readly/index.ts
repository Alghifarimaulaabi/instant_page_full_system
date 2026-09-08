// @ts-nocheck
import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./Navbar";
import { heroComponents } from "./Hero";
import { trustSocialProofComponents } from "./TrustSocialProof";
import { problemSolutionComponents } from "./ProblemSolution";
import { whatsInsideComponents } from "./WhatsInside";
import { productPreviewComponents } from "./ProductPreview";
import { keyBenefitsComponents } from "./KeyBenefits";
import { authorComponents } from "./Author";
import { testimonialsComponents } from "./Testimonials";
import { pricingComponents } from "./Pricing";
import { faqComponents } from "./Faq";
import { finalCtaComponents } from "./FinalCta";
import { footerComponents } from "./Footer";
import { floatingWhatsAppComponents } from "./FloatingWhatsApp";

export const readlySections: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...trustSocialProofComponents,
  ...problemSolutionComponents,
  ...whatsInsideComponents,
  ...productPreviewComponents,
  ...keyBenefitsComponents,
  ...authorComponents,
  ...testimonialsComponents,
  ...pricingComponents,
  ...faqComponents,
  ...finalCtaComponents,
  ...footerComponents,
  ...floatingWhatsAppComponents,
};

export const readlyComponents: Config["components"] = readlySections;
export const readlyKeys = Object.keys(readlyComponents);
