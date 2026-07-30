export type Template = {
  id: string;
  name: string;
  description: string;
  sections: string[];
};

export const TEMPLATES: Template[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Hero besar, fitur grid, CTA kontak di bawah",
    sections: [
      "Header",
      "HeroSection",
      "ServicesSection",
      "WhySection",
      "TestimonialsSection",
      "FAQSection",
      "CTASection",
      "FooterSection",
    ],
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Fokus ke satu pesan utama + kontak",
    sections: [
      "HeaderCentered",
      "HeroCentered",
      "AboutMinimal",
      "ServicesList",
      "CTASection",
      "FooterMinimal",
    ],
  },
];

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
