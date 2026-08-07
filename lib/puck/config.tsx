import type { Config } from "@puckeditor/core";
import { allSections, petcareKeys, vetcareKeys } from "./sections";

export const config: Config = {
  root: {
    fields: {
      title: { type: "text", label: "Page Title" },
    },
    defaultProps: {
      title: "VetPet Home",
    },
  },
  categories: {
    layout: { title: "Layout & Navigation", components: ["Header", "HeaderCentered", "FooterSection", "FooterMinimal"] },
    hero: { title: "Hero & Banners", components: ["HeroSection", "HeroCentered", "HeroSplit", "CTASection"] },
    about: { title: "About & Story", components: ["PassionSection", "AboutMinimal"] },
    services: { title: "Services & Pricing", components: ["ServicesSection", "ServicesList", "ServicesCardsExpanded"] },
    why: { title: "Features & Why Us", components: ["WhySection", "WhyBoxesGrid"] },
    doctors: { title: "Doctors & Team", components: ["DoctorsSection", "DoctorsGrid"] },
    social: { title: "Reviews, FAQ & Extras", components: ["TestimonialsSection", "FAQSection", "TickerRibbon"] },
    atomic: { title: "Custom Layout Builders (Freeform)", components: ["CustomColumns", "CustomHeading", "CustomText", "CustomImage", "CustomButton"] },
    forms: { title: "Lead Generation", components: ["LeadForm"] },
    petcareTemplate: { title: "Template: Petcare 🐾", components: petcareKeys },
    vetcareTemplate: { title: "Template: Vetcare 🩺", components: vetcareKeys },
  },
  components: allSections,
};
