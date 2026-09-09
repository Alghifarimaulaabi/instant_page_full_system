export type Template = {
  id: string;
  name: string;
  category: string;
  categoryName?: string;
  categoryId?: string;
  description: string;
  previewImage: string;
  tags: string[];
  features?: string[];
  targetTypes: string[]; // "produk" | "jasa" | "event" | "kelas" | "campaign"
  targetGoals: string[]; // "leads" | "sales" | "booking" | "ticketing"
  businessTypeId?: string;
  layoutId?: string;
  themeId?: string;
  sections: string[];
};

export const TEMPLATES: Template[] = [
  {
    id: "readly",
    name: "Readly — Ebook & Digital Promo",
    category: "EBOOK",
    categoryName: "Produk Digital & Ebook",
    categoryId: "ebook",
    description:
      "Template konversi tinggi produk digital dengan hero mockup ebook 3D, silabus bab editorial, preview halaman, profil penulis, pricing offer, dan checkout WhatsApp.",
    previewImage: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
    tags: ["Ebook", "Mockup 3D", "Produk Digital", "Silabus Bab", "Direct Checkout", "WhatsApp Order"],
    features: [
      "Hero 3D ebook mockup dengan kedalaman presisi & platform silinder",
      "Silabus bab editorial interaktif tanpa kartu berdesakan",
      "Preview komposisi halaman buku berformat PDF & ePub",
      "Box penawaran harga promo focal point & garansi 30 hari",
    ],
    targetTypes: ["produk", "kelas", "campaign"],
    targetGoals: ["sales", "leads"],
    businessTypeId: "ebook",
    layoutId: "readly",
    themeId: "modern-indigo",
    sections: [
      "Readly_Navbar",
      "Readly_Hero",
      "Readly_TrustSocialProof",
      "Readly_ProblemSolution",
      "Readly_WhatsInside",
      "Readly_ProductPreview",
      "Readly_KeyBenefits",
      "Readly_Author",
      "Readly_Testimonials",
      "Readly_Pricing",
      "Readly_Faq",
      "Readly_FinalCta",
      "Readly_Footer",
      "Readly_FloatingWhatsApp",
    ],
  },
  {
    id: "mode",
    name: "MODE. Atelier & Boutique",
    category: "FASHION",
    categoryName: "Fashion & Lifestyle",
    categoryId: "fashion",
    description:
      "Template editorial fashion & brand promo mewah dengan hero portrait model, circular badge, katalog produk, lookbook majalah, dan order WhatsApp.",
    previewImage: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
    tags: ["Fashion", "Lookbook", "WhatsApp order", "New Drops", "Editorial"],
    features: [
      "Hero editorial mewah dengan circular stamp badge & typography serif",
      "Katalog New Drop lengkap foto produk, harga Rupiah & color swatches",
      "Spread lookbook asimetris bergaya majalah fashion Vogue",
      "Promo seasonal drop countdown & order instan WhatsApp",
    ],
    targetTypes: ["produk", "campaign"],
    targetGoals: ["sales", "leads"],
    businessTypeId: "fashion",
    layoutId: "mode",
    themeId: "editorial-camel",
    sections: [
      "Mode_Navbar",
      "Mode_Hero",
      "Mode_Marquee",
      "Mode_Categories",
      "Mode_Products",
      "Mode_Lookbook",
      "Mode_BrandStory",
      "Mode_PromoBanner",
      "Mode_Reviews",
      "Mode_Footer",
      "Mode_FloatingWhatsApp",
    ],
  },
  {
    id: "lumiere",
    name: "Lumière Café & Resto",
    category: "CAFE & RESTO",
    categoryName: "Kuliner & Resto",
    categoryId: "kuliner",
    description:
      "Template restoran & artisan cafe elegan bernuansa gelap mewah dengan hero foto imersif, menu signature, galeri suasana, dan reservasi meja WhatsApp.",
    previewImage: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
    tags: ["Cafe & Resto", "Reservasi Meja", "Signature Menu", "Galeri Suasana"],
    features: [
      "Hero foto imersif dengan overlay sinematik & scroll hint",
      "Katalog menu signature lengkap foto, deskripsi & harga",
      "Galeri suasana cafe & testimoni tamu bintang 5",
      "Reservasi meja instan via WhatsApp & form booking online",
    ],
    targetTypes: ["produk", "jasa", "campaign"],
    targetGoals: ["booking", "sales", "leads"],
    businessTypeId: "kuliner",
    layoutId: "lumiere",
    themeId: "emerald",
    sections: [
      "Lumiere_Navbar",
      "Lumiere_Hero",
      "Lumiere_About",
      "Lumiere_Menu",
      "Lumiere_Gallery",
      "Lumiere_Testimonials",
      "Lumiere_Reservation",
      "Lumiere_Footer",
      "Lumiere_FloatingWhatsApp",
    ],
  },
  {
    id: "smilecare",
    name: "SmileCare Dental Premium",
    category: "KLINIK",
    categoryName: "Klinik Gigi & Dental",
    categoryId: "klinik-gigi",
    description:
      "Template klinik gigi modern dengan tata letak bento grid, showcase spesialis, testimoni pasien bintang 5, dan reservasi instan.",
    previewImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn",
    tags: ["Klinik gigi", "Bento grid", "Showcase dokter", "WhatsApp booking"],
    features: [
      "Bento grid keunggulan & standar sterilisasi modern",
      "Katalog layanan estetik, behel, bleaching, & pediatrik",
      "Profil dokter spesialis & galeri fasilitas klinik",
      "Ulasan pasien bintang 5 & formulir booking instan",
    ],
    targetTypes: ["jasa", "kelas", "produk", "campaign"],
    targetGoals: ["booking", "leads"],
    businessTypeId: "klinik-gigi",
    layoutId: "smilecare",
    themeId: "emerald",
    sections: [
      "Smilecare_Navbar",
      "Smilecare_Hero",
      "Smilecare_WhyUs",
      "Smilecare_Services",
      "Smilecare_Doctors",
      "Smilecare_Testimonials",
      "Smilecare_Gallery",
      "Smilecare_Faq",
      "Smilecare_CtaBanner",
      "Smilecare_Footer",
      "Smilecare_FloatingWhatsApp",
    ],
  },
  {
    id: "klinik-gigi",
    name: "Klinik Gigi Promo",
    category: "KLINIK",
    categoryName: "Klinik Kesehatan",
    categoryId: "klinik-kesehatan",
    description:
      "Template klinik gigi siap pakai untuk promosi perawatan, booking pasien, benefit layanan, testimoni, dan CTA WhatsApp.",
    previewImage: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    tags: ["Klinik gigi", "Booking pasien", "Lead generation", "WhatsApp CTA"],
    features: [
      "Form reservasi jadwal konsultasi WhatsApp",
      "Daftar dokter spesialis & jadwal praktik",
      "Katalog layanan perawatan gigi & estetik",
      "Galeri Before-After & ulasan pasien nyata",
    ],
    targetTypes: ["jasa", "kelas", "produk", "campaign"],
    targetGoals: ["booking", "leads"],
    businessTypeId: "klinik-gigi",
    layoutId: "classic",
    themeId: "emerald",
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
    id: "webitalk",
    name: "WebiTalk — Live Webinar & Kelas Online",
    category: "WEBINAR",
    categoryName: "Webinar & Kelas Online",
    categoryId: "webinar",
    description:
      "Template konversi tinggi live masterclass & online webinar dengan hero grup instruktur, live badge, silabus materi, agenda rundown, benefit eksklusif, registrasi early bird, dan WhatsApp checkout.",
    previewImage: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=1200&q=80",
    tags: ["Webinar", "Kelas Online", "Live Zoom", "Silabus Modul", "Early Bird", "WhatsApp Order"],
    features: [
      "Hero komposisi 3 instruktur profesional dengan live badge & floating depth cards",
      "Silabus materi 6 modul terstruktur lengkap durasi & key takeaway",
      "Timeline agenda rundown acara interaktif & profil instruktur terverifikasi",
      "Box penawaran tiket Early Bird focal point & garansi 100% kepuasan",
    ],
    targetTypes: ["kelas", "event", "produk", "campaign"],
    targetGoals: ["leads", "sales", "ticketing"],
    businessTypeId: "webinar",
    layoutId: "webitalk",
    themeId: "royal-blue",
    sections: [
      "Webitalk_Navbar",
      "Webitalk_Hero",
      "Webitalk_Stats",
      "Webitalk_About",
      "Webitalk_WhatYouLearn",
      "Webitalk_Speakers",
      "Webitalk_Agenda",
      "Webitalk_Benefits",
      "Webitalk_Testimonials",
      "Webitalk_Pricing",
      "Webitalk_Faq",
      "Webitalk_FinalCta",
      "Webitalk_Footer",
      "Webitalk_FloatingWhatsApp",
    ],
  },
  {
    id: "taste-table",
    name: "Taste & Table",
    category: "CAFE & RESTO",
    categoryName: "Kuliner & Resto",
    categoryId: "kuliner",
    description:
      "Template promo restoran dengan menu unggulan, suasana tempat, lokasi, jam buka, dan reservasi WhatsApp.",
    previewImage: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
    tags: ["Cafe & Resto", "Reservasi", "Menu", "Lokasi"],
    features: [
      "Katalog menu signature lengkap foto & harga",
      "Tombol reservasi meja langsung via WhatsApp",
      "Galeri interior, suasana tempat, & foto hidangan",
      "Peta interaktif, rute lokasi, & jam operasional",
    ],
    targetTypes: ["produk", "jasa", "campaign"],
    targetGoals: ["booking", "sales", "leads"],
    businessTypeId: "kuliner",
    layoutId: "classic",
    themeId: "forest",
    sections: [
      "Header",
      "HeroSection",
      "ServicesSection",
      "WhySection",
      "TestimonialsSection",
      "CTASection",
      "FooterSection",
    ],
  },
  {
    id: "petcare",
    name: "Petcare Modern",
    category: "KLINIK",
    categoryName: "Klinik Hewan & Petshop",
    categoryId: "klinik-hewan",
    description:
      "Template ceria dan hangat, sangat cocok untuk petshop, grooming salon, atau layanan kesehatan hewan.",
    previewImage: "/assets/petcare_preview.jpg",
    tags: ["Klinik hewan", "Booking grooming", "Pet care", "WhatsApp CTA"],
    features: [
      "Form janji temu jadwal dokter hewan & grooming",
      "Daftar paket perawatan & vaksinasi",
      "Review & testimoni pemilik anabul",
      "Showcase tenaga medis & fasilitas lengkap",
    ],
    targetTypes: ["jasa", "produk"],
    targetGoals: ["booking", "leads", "sales"],
    businessTypeId: "klinik-hewan",
    layoutId: "petcare",
    themeId: "emerald",
    sections: [
      "KlinikHewan_HeaderNav",
      "KlinikHewan_HeroSplit",
      "KlinikHewan_ServicesGrid",
      "KlinikHewan_WhyUsList",
      "KlinikHewan_DoctorsSlider",
      "KlinikHewan_ReviewsSection",
      "KlinikHewan_AreasWeServe",
      "KlinikHewan_FooterBar",
    ],
  },
  {
    id: "vetcare",
    name: "Vetcare Pro",
    category: "KLINIK",
    categoryName: "Klinik Hewan & Petshop",
    categoryId: "klinik-hewan",
    description:
      "Desain elegan dan terpercaya khusus untuk klinik dokter hewan profesional dengan showcase lengkap.",
    previewImage: "/assets/vetcare_preview.jpg",
    tags: ["Dokter hewan", "Konsultasi medis", "Jadwal dokter", "Reservasi"],
    features: [
      "Showcase dokter spesialis & tim medis",
      "Fasilitas bedah, laboratorium, & rawat inap",
      "Carousel galeri foto klinik modern",
      "Kontak darurat & booking online 24/7",
    ],
    targetTypes: ["jasa"],
    targetGoals: ["booking", "leads"],
    businessTypeId: "klinik-hewan",
    layoutId: "vetcare",
    themeId: "forest",
    sections: [
      "Vetcare_Navbar",
      "Vetcare_HeroSlider",
      "Vetcare_AboutSection",
      "Vetcare_GalleryCarousel",
      "Vetcare_DoctorsGrid",
      "Vetcare_FooterBar",
    ],
  },
  {
    id: "anabul",
    name: "Anabul Clinic & Hospital",
    category: "KLINIK",
    categoryName: "Klinik Hewan & Petshop",
    categoryId: "klinik-hewan",
    description:
      "Desain komprehensif fokus pada unit darurat 24 jam, rawat inap, paket vaksinasi & operasi, serta reservasi WhatsApp cepat.",
    previewImage: "/assets/banner_golden.jpg",
    tags: ["Klinik hewan", "Darurat 24 Jam", "Operasi & Rawat Inap", "WhatsApp CTA"],
    features: [
      "Hotline darurat 24 jam & booking konsultasi dokter",
      "Tabel paket vaksinasi & rawat inap anabul",
      "Showcase ruang operasi & fasilitas medis modern",
      "Cek jangkauan home service dokter hewan",
    ],
    targetTypes: ["jasa", "produk", "campaign"],
    targetGoals: ["booking", "leads"],
    businessTypeId: "klinik-hewan",
    layoutId: "anabul",
    themeId: "emerald",
    sections: [
      "KlinikHewan_HeaderNav",
      "KlinikHewan_HeroSplit",
      "KlinikHewan_ServicesGrid",
      "CTASection",
      "KlinikHewan_WhyUsList",
      "KlinikHewan_ReviewsSection",
      "KlinikHewan_AreasWeServe",
      "KlinikHewan_FooterBar",
    ],
  },
  {
    id: "ebook-sales",
    name: "Digital Ebook & Lead Magnet",
    category: "EBOOK",
    categoryName: "Produk Digital",
    categoryId: "digital",
    description:
      "Layout konversi tinggi untuk promosi dan penjualan buku digital, panduan PDF, atau materi edukasi.",
    previewImage: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
    tags: ["Ebook", "Produk digital", "Direct checkout", "Lead magnet"],
    features: [
      "Preview daftar isi & sampel bab gratis",
      "Form Instant Download / Lead Capture",
      "Ulasan & testimoni nyata dari pembaca",
      "Integrasi pembelian dan konfirmasi via WhatsApp",
    ],
    targetTypes: ["produk", "kelas", "campaign"],
    targetGoals: ["sales", "leads"],
    businessTypeId: "ebook",
    layoutId: "classic",
    themeId: "emerald",
    sections: [
      "Header",
      "HeroSection",
      "WhySection",
      "ServicesSection",
      "TestimonialsSection",
      "CTASection",
      "FooterSection",
    ],
  },
  {
    id: "event-festival",
    name: "Concert & Festival Ticket",
    category: "EVENT",
    categoryName: "Event & Hiburan",
    categoryId: "event",
    description:
      "Layout dinamis dan atraktif untuk konser musik, workshop, festival, atau seminar dengan fokus penjualan tiket.",
    previewImage: "/assets/themes_thumbs/tema-event-thumbs.jpg",
    tags: ["Event festival", "Ticketing", "Beli tiket", "Countdown"],
    features: [
      "Integrasi tombol registrasi & beli tiket",
      "Showcase line-up performer & guest star",
      "Rundown jadwal acara & petunjuk lokasi maps",
      "Widget hitung mundur (countdown) acara",
    ],
    targetTypes: ["event", "campaign", "kelas"],
    targetGoals: ["ticketing", "sales", "leads"],
    businessTypeId: "event",
    layoutId: "classic",
    themeId: "forest",
    sections: [
      "Header",
      "HeroSection",
      "ServicesSection",
      "WhySection",
      "TestimonialsSection",
      "CTASection",
      "FooterSection",
    ],
  },
  {
    id: "fashion-store",
    name: "Urban Apparel & Lookbook",
    category: "FASHION",
    categoryName: "Fashion & Lifestyle",
    categoryId: "fashion",
    description:
      "Katalog produk elegan dengan visual lookbook melimpah untuk brand fashion, busana, dan apparel.",
    previewImage: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
    tags: ["Fashion", "Lookbook", "WhatsApp order", "Katalog produk"],
    features: [
      "Grid photo lookbook koleksi outfit terbaru",
      "Highlight produk best seller & promo terbatas",
      "Fitur Quick Order via chat WhatsApp",
      "Review pelanggan terverifikasi",
    ],
    targetTypes: ["produk", "campaign"],
    targetGoals: ["sales", "leads"],
    businessTypeId: "fashion",
    layoutId: "classic",
    themeId: "emerald",
    sections: [
      "Header",
      "HeroSection",
      "ServicesSection",
      "WhySection",
      "TestimonialsSection",
      "CTASection",
      "FooterSection",
    ],
  },
  {
    id: "classic",
    name: "Classic Clinic",
    category: "KLINIK",
    categoryName: "Klinik Kesehatan",
    categoryId: "klinik-kesehatan",
    description: "Desain profesional dan bersih untuk klinik medis umum atau klinik gigi.",
    previewImage: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    tags: ["Klinik", "Medis", "Booking pasien", "WhatsApp CTA"],
    features: [
      "Header & navigasi rapi",
      "Hero section dengan form kontak",
      "Daftar layanan & testimoni pasien",
      "Footer informatif",
    ],
    targetTypes: ["jasa", "kelas", "produk"],
    targetGoals: ["leads", "booking"],
    businessTypeId: "klinik-gigi",
    layoutId: "classic",
    themeId: "forest",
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
];

export function getTemplateById(id: string): Template | undefined {
  return (
    TEMPLATES.find((t) => t.id === id) ||
    TEMPLATES.find((t) => t.businessTypeId === id) ||
    TEMPLATES[0]
  );
}

/**
 * Mendapatkan daftar template yang diurutkan berdasarkan kecocokan
 * terhadap jenis bisnis (type) dan tujuan (goal).
 */
export function getRecommendedTemplates(
  businessType?: string | null,
  goal?: string | null
): { templates: Template[]; bestMatchId: string } {
  const normType = (businessType || "").toLowerCase().trim();
  const normGoal = (goal || "").toLowerCase().trim();

  // Scoring function
  const scored = TEMPLATES.map((tpl) => {
    let score = 0;
    const matchesType = normType ? tpl.targetTypes.includes(normType) : false;
    const matchesGoal = normGoal ? tpl.targetGoals.includes(normGoal) : false;

    if (matchesType && matchesGoal) score += 10;
    else if (matchesType) score += 5;
    else if (matchesGoal) score += 4;

    // Direct match overrides based on typical high-intent pairs:
    if (normType === "kelas" && normGoal === "booking" && tpl.id === "klinik-gigi") {
      score += 15;
    } else if ((normType === "kelas" || normType === "webinar") && (tpl.id === "webitalk" || tpl.id === "webinar-conversion")) {
      score += 15;
    } else if (normType === "produk" && normGoal === "sales" && tpl.id === "ebook-sales") {
      score += 15;
    } else if (normType === "event" && normGoal === "ticketing" && tpl.id === "event-festival") {
      score += 15;
    }

    return { tpl, score };
  });

  // Filter out duplicates (like 'classic' which is alias for klinik)
  const uniqueScored = scored.filter((item) => item.tpl.id !== "classic");

  uniqueScored.sort((a, b) => b.score - a.score);

  const templates = uniqueScored.map((item) => item.tpl);
  const bestMatchId = templates[0]?.id || TEMPLATES[0].id;

  return { templates, bestMatchId };
}
