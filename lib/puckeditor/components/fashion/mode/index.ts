// @ts-nocheck
import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./Navbar";
import { heroComponents } from "./Hero";
import { marqueeComponents } from "./Marquee";
import { categoriesComponents } from "./Categories";
import { productsComponents } from "./Products";
import { lookbookComponents } from "./Lookbook";
import { brandStoryComponents } from "./BrandStory";
import { promoBannerComponents } from "./PromoBanner";
import { reviewsComponents } from "./Reviews";
import { footerComponents } from "./Footer";
import { floatingWhatsAppComponents } from "./FloatingWhatsApp";

export const modeSections: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...marqueeComponents,
  ...categoriesComponents,
  ...productsComponents,
  ...lookbookComponents,
  ...brandStoryComponents,
  ...promoBannerComponents,
  ...reviewsComponents,
  ...footerComponents,
  ...floatingWhatsAppComponents,
};

export const modeComponents: Config["components"] = modeSections;

export const modeKeys = Object.keys(modeComponents);
