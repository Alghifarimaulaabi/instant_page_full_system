// @ts-nocheck
import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./Navbar";
import { heroComponents } from "./Hero";
import { aboutComponents } from "./About";
import { menuComponents } from "./Menu";
import { galleryComponents } from "./Gallery";
import { testimonialsComponents } from "./Testimonials";
import { reservationComponents } from "./Reservation";
import { footerComponents } from "./Footer";
import { floatingWhatsAppComponents } from "./FloatingWhatsApp";

export const lumiereSections: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...aboutComponents,
  ...menuComponents,
  ...galleryComponents,
  ...testimonialsComponents,
  ...reservationComponents,
  ...footerComponents,
  ...floatingWhatsAppComponents,
};

export const lumiereComponents: Config["components"] = lumiereSections;

export const lumiereKeys = Object.keys(lumiereComponents);