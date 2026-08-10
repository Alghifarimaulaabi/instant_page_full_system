export type Template = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  previewImage: string;
  sections: string[];
};

export const TEMPLATES: Template[] = [
  {
    id: "classic",
    name: "Classic Clinic",
    description: "Desain profesional dan bersih untuk klinik medis umum atau klinik gigi.",
    categoryId: "klinik-kesehatan",
    categoryName: "Klinik Kesehatan",
    previewImage: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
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
    id: "petcare",
    name: "Petcare Modern",
    description: "Template ceria dan hangat, sangat cocok untuk petshop atau layanan grooming.",
    categoryId: "klinik-hewan",
    categoryName: "Klinik Hewan & Petshop",
    previewImage: "/assets/petcare_preview.jpg",
    sections: [
      "Petcare_HeaderNav",
      "Petcare_HeroSplit",
      "Petcare_ServicesGrid",
      "Petcare_WhyUsList",
      "Petcare_DoctorsSlider",
      "Petcare_ReviewsSection",
      "Petcare_Contact",
      "Petcare_FooterBar",
    ],
  },
  {
    id: "vetcare",
    name: "Vetcare Pro",
    description: "Desain elegan dan terpercaya khusus untuk klinik dokter hewan profesional.",
    categoryId: "klinik-hewan",
    categoryName: "Klinik Hewan & Petshop",
    previewImage: "/assets/vetcare_preview.jpg",
    sections: [
      "Vetcare_Navbar",
      "Vetcare_HeroSlider",
      "Vetcare_AboutUs",
      "Vetcare_DoctorsGrid",
      "Vetcare_GalleryCarousel",
      "Vetcare_FooterBar",
    ],
  },
];

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
