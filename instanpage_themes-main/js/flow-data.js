/*
 * Single source of truth for template data across the whole site.
 *
 * Used by the homepage showcase (js/main.js) AND the order-flow funnel
 * (rekomendasi / preview / checkout / dashboard). Each entry carries:
 *   - presentation fields for the homepage mock (brand, label, title, copy,
 *     colors, benefits, thumbnail)
 *   - funnel fields for the recommendation engine (type, goals, bestFor)
 *   - an `en` object with English overrides for localized fields
 *
 * Real editable templates can be registered by loading `templates/*.js`
 * before this file. index.html and every flow page load this file before
 * their page script.
 */

const BUILTIN_TEMPLATE_CATALOG = [
  {
    id: "klinik-gigi-promo",
    name: "Klinik Gigi Promo",
    category: "Klinik",
    type: "jasa",
    goals: ["booking", "leads"],
    description:
      "Template untuk promo layanan, booking pasien, benefit, testimoni, dan CTA WhatsApp dalam satu flow yang rapi.",
    bestFor: ["Klinik", "Booking", "Lead generation", "WhatsApp CTA"],
    brand: "Halo Dental",
    label: "Senyum sehat dimulai hari ini",
    title: "Perawatan gigi nyaman untuk seluruh keluarga.",
    copy: "Dokter berpengalaman, layanan lengkap, dan jadwal fleksibel untuk senyum terbaikmu.",
    thumbnail: "assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    thumbnailAlt: "Preview landing page Klinik Gigi Promo",
    colors: { accent: "#159b8c", soft: "#c7f2ea", background: "#f5fffc", text: "#0d3d38" },
    benefits: [
      "Hero promosi jelas",
      "Section benefit layanan",
      "CTA booking WhatsApp",
      "Layout mobile-friendly",
    ],
    en: {
      name: "Dental Clinic Promotion",
      category: "Clinic",
      description:
        "A template for services, patient bookings, benefits, testimonials, and a WhatsApp CTA in one clear flow.",
      bestFor: ["Clinic", "Booking", "Lead generation", "WhatsApp CTA"],
      label: "A healthier smile starts today",
      title: "Comfortable dental care for the whole family.",
      copy: "Experienced dentists, complete services, and flexible schedules for your best smile.",
      thumbnailAlt: "Preview of the Dental Clinic Promotion landing page",
      benefits: [
        "Clear promotional hero",
        "Service benefits section",
        "WhatsApp booking CTA",
        "Mobile-friendly layout",
      ],
    },
  },
  {
    id: "creative-summit",
    name: "Creative Summit",
    category: "Event",
    type: "event",
    goals: ["ticketing", "leads"],
    description:
      "Landing page event dengan agenda, pembicara, harga tiket, sponsor, dan CTA registrasi yang mudah ditemukan.",
    bestFor: ["Event", "Ticketing", "Registrasi", "Agenda"],
    brand: "CREATIVE / 26",
    label: "Jakarta · 18 September",
    title: "Temukan ide baru. Bangun koneksi nyata.",
    copy: "Satu hari untuk belajar langsung dari praktisi kreatif dan bisnis yang sudah teruji.",
    thumbnail: "assets/themes_thumbs/tema-event-thumbs.jpg",
    thumbnailAlt: "Preview landing page Creative Summit",
    colors: { accent: "#ec5b3f", soft: "#ffd9ce", background: "#fff8f3", text: "#31201b" },
    benefits: [
      "Agenda mudah dipindai",
      "Highlight pembicara",
      "CTA beli tiket",
      "Sponsor & social proof",
    ],
    en: {
      category: "Event",
      description:
        "An event landing page with the agenda, speakers, ticket pricing, sponsors, and an easy-to-find registration CTA.",
      bestFor: ["Event", "Ticketing", "Registration", "Agenda"],
      label: "Jakarta · September 18",
      title: "Discover new ideas. Build real connections.",
      copy: "One day to learn directly from proven creative and business practitioners.",
      thumbnailAlt: "Preview of the Creative Summit landing page",
      benefits: [
        "Scannable agenda",
        "Speaker highlights",
        "Ticket purchase CTA",
        "Sponsors and social proof",
      ],
    },
  },
  {
    id: "ebook-launch-kit",
    name: "Ebook Launch Kit",
    category: "Ebook",
    type: "produk",
    goals: ["sales", "leads"],
    description:
      "Template penjualan produk digital yang menampilkan isi, bonus, testimoni pembaca, dan checkout dalam alur singkat.",
    bestFor: ["Produk digital", "Sales", "Checkout", "Testimoni"],
    brand: "PAGEWISE",
    label: "Panduan praktis untuk bisnis",
    title: "Ubah ide jadi produk digital yang laku.",
    copy: "Langkah terstruktur untuk menulis, meluncurkan, dan menjual ebook pertamamu.",
    thumbnail: "assets/themes_thumbs/tema-ebook-thumbs.jpg",
    thumbnailAlt: "Preview landing page Ebook Launch Kit",
    colors: { accent: "#7c5cff", soft: "#e7e0ff", background: "#fbf9ff", text: "#27203d" },
    benefits: [
      "Visual cover kuat",
      "Preview isi ebook",
      "Bonus & testimoni",
      "CTA checkout jelas",
    ],
    en: {
      category: "Ebook",
      description:
        "A digital-product sales template that presents the contents, bonuses, reader testimonials, and checkout in a concise flow.",
      bestFor: ["Digital product", "Sales", "Checkout", "Testimonials"],
      label: "A practical business guide",
      title: "Turn your idea into a digital product that sells.",
      copy: "A structured approach to writing, launching, and selling your first ebook.",
      thumbnailAlt: "Preview of the Ebook Launch Kit landing page",
      benefits: [
        "Strong cover visual",
        "Ebook content preview",
        "Bonuses and testimonials",
        "Clear checkout CTA",
      ],
    },
  },
  {
    id: "webinar-conversion",
    name: "Webinar Conversion",
    category: "Webinar",
    type: "kelas",
    goals: ["leads", "ticketing"],
    description:
      "Halaman registrasi webinar dengan topik, host, hasil belajar, jadwal, dan form pendaftaran yang fokus.",
    bestFor: ["Kelas", "Webinar", "Leads", "Form registrasi"],
    brand: "GROWTH ROOM",
    label: "Live masterclass",
    title: "Bikin campaign yang nggak cuma ramai.",
    copy: "Pelajari cara mengubah perhatian audiens menjadi leads dan penjualan yang terukur.",
    thumbnail: "assets/themes_thumbs/tema-webinar-thumbs.jpg",
    thumbnailAlt: "Preview landing page Webinar Conversion",
    colors: { accent: "#2962ff", soft: "#dce7ff", background: "#f7f9ff", text: "#14234d" },
    benefits: [
      "Topik langsung terbaca",
      "Profil host ringkas",
      "Benefit yang spesifik",
      "Form registrasi fokus",
    ],
    en: {
      category: "Webinar",
      description:
        "A focused webinar registration page with the topic, host, learning outcomes, schedule, and signup form.",
      bestFor: ["Class", "Webinar", "Leads", "Registration form"],
      label: "Live masterclass",
      title: "Build campaigns that do more than attract attention.",
      copy: "Learn how to turn audience attention into measurable leads and sales.",
      thumbnailAlt: "Preview of the Webinar Conversion landing page",
      benefits: [
        "Immediately clear topic",
        "Concise host profile",
        "Specific benefits",
        "Focused registration form",
      ],
    },
  },
  {
    id: "taste-table",
    name: "Taste & Table",
    category: "Cafe & Resto",
    type: "jasa",
    goals: ["booking", "sales"],
    description:
      "Template promo restoran dengan menu unggulan, suasana tempat, lokasi, jam buka, dan reservasi WhatsApp.",
    bestFor: ["Cafe & Resto", "Reservasi", "Menu", "Lokasi"],
    brand: "SORA TABLE",
    label: "Seasonal dining",
    title: "Rasa yang akrab, dibuat lebih istimewa.",
    copy: "Bahan segar, menu musiman, dan ruang hangat untuk setiap pertemuan.",
    thumbnail: "assets/themes_thumbs/tema-cafe-thumbs.jpg",
    thumbnailAlt: "Preview landing page Taste & Table",
    colors: { accent: "#bd653c", soft: "#f2dccb", background: "#fffaf2", text: "#3c271c" },
    benefits: [
      "Menu unggulan visual",
      "Galeri suasana",
      "Lokasi & jam buka",
      "CTA reservasi",
    ],
    en: {
      category: "Cafe & Restaurant",
      description:
        "A restaurant promotion template featuring menu highlights, atmosphere, location, opening hours, and WhatsApp reservations.",
      bestFor: ["Cafe & Restaurant", "Reservation", "Menu", "Location"],
      label: "Seasonal dining",
      title: "Familiar flavors, made more memorable.",
      copy: "Fresh ingredients, seasonal menus, and a welcoming space for every gathering.",
      thumbnailAlt: "Preview of the Taste & Table landing page",
      benefits: [
        "Visual menu highlights",
        "Atmosphere gallery",
        "Location and opening hours",
        "Reservation CTA",
      ],
    },
  },
  {
    id: "studio-drop",
    name: "Studio Drop",
    category: "Fashion",
    type: "produk",
    goals: ["sales", "campaign"],
    description:
      "Landing page koleksi fashion dengan campaign visual, produk pilihan, detail bahan, dan CTA belanja.",
    bestFor: ["Fashion", "Sales", "Campaign", "Katalog"],
    brand: "NARA / STUDIO",
    label: "Limited collection 06",
    title: "Essentials made to move with you.",
    copy: "Potongan serbaguna, material nyaman, dan warna yang mudah kamu padukan.",
    thumbnail: "assets/themes_thumbs/tema-fashion-thumbs.jpg",
    thumbnailAlt: "Preview landing page Studio Drop",
    colors: { accent: "#1c1c1c", soft: "#dfd9d0", background: "#f4f0e9", text: "#161616" },
    benefits: [
      "Campaign visual kuat",
      "Highlight produk",
      "Detail material",
      "CTA belanja langsung",
    ],
    en: {
      category: "Fashion",
      description:
        "A fashion collection landing page with campaign visuals, featured products, material details, and a shopping CTA.",
      bestFor: ["Fashion", "Sales", "Campaign", "Catalog"],
      label: "Limited collection 06",
      title: "Essentials made to move with you.",
      copy: "Versatile cuts, comfortable materials, and colors that are easy to mix and match.",
      thumbnailAlt: "Preview of the Studio Drop landing page",
      benefits: [
        "Strong campaign visual",
        "Product highlights",
        "Material details",
        "Direct shopping CTA",
      ],
    },
  },
];

const TEMPLATE_CATALOG = mergeRegisteredTemplates(BUILTIN_TEMPLATE_CATALOG);

function mergeRegisteredTemplates(baseCatalog) {
  const templateMap = new Map(
    baseCatalog.map((template) => [template.id, { ...template }]),
  );

  (window.InstanpageTemplateRegistry || []).forEach((template) => {
    templateMap.set(template.id, { ...template });
  });

  return Array.from(templateMap.values());
}

const PACKAGE_PLANS = [
  {
    id: "starter",
    name: "Starter",
    priceIdr: "Rp 99rb",
    priceUsd: "$6",
    durationId: "/3 bulan",
    durationEn: "/3 months",
    descriptionId: "Untuk mulai cepat",
    descriptionEn: "For a quick start",
    isRecommended: false,
  },
  {
    id: "growth",
    name: "Growth",
    priceIdr: "Rp 249rb",
    priceUsd: "$15",
    durationId: "/3 bulan",
    durationEn: "/3 months",
    descriptionId: "Paling fleksibel",
    descriptionEn: "Most flexible",
    isRecommended: true,
  },
  {
    id: "pro",
    name: "Pro",
    priceIdr: "Rp 799rb",
    priceUsd: "$49",
    durationId: "/tahun",
    durationEn: "/year",
    descriptionId: "Untuk kebutuhan lebih serius",
    descriptionEn: "For more serious needs",
    isRecommended: false,
  },
];

/*
 * Maps a landing-page type to the catalog `type` values it should favor.
 * "campaign" has no dedicated template, so it leans on the chosen goal.
 */
const TYPE_AFFINITY = {
  produk: ["produk"],
  jasa: ["jasa"],
  event: ["event"],
  kelas: ["kelas"],
  campaign: ["produk", "event"],
};

/*
 * Returns a localized view of a catalog entry, merging the English overrides
 * on top of the base (Indonesian) fields when `english` is true.
 */
function localizeTemplate(template, english) {
  return english && template.en ? { ...template, ...template.en } : template;
}

/*
 * Scores every template against the onboarding answers and returns them
 * sorted from most to least relevant. The top entry is flagged so the UI
 * can show the "Paling cocok" label. Always returns the full catalog so
 * the recommendation screen never dead-ends on an empty state.
 */
function recommendTemplates(pageType, goal) {
  const affinity = TYPE_AFFINITY[pageType] || [];

  const scored = TEMPLATE_CATALOG.map((template) => {
    let score = 0;

    if (affinity.includes(template.type)) {
      score += 2;
    }

    if (template.goals.includes(goal)) {
      score += 2;
    }

    return { ...template, score };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.map((template, index) => ({
    ...template,
    isRecommended: index === 0 && template.score > 0,
  }));
}

function getTemplateById(templateId) {
  return TEMPLATE_CATALOG.find((template) => template.id === templateId) || null;
}

function getPlanById(planId) {
  return PACKAGE_PLANS.find((plan) => plan.id === planId) || null;
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, " dan ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/*
 * Builds the LandingPageProject the dashboard/editor operate on, seeding the
 * editor form with sensible defaults pulled from the chosen template.
 */
function createDefaultProject(template) {
  const now = new Date().toISOString();

  return {
    templateId: template.id,
    title: `Landing Page ${template.name}`,
    slug: slugify(template.name),
    status: "draft",
    content: {
      headline: template.title,
      subheadline: template.copy,
      ctaText: "Hubungi Kami",
      ctaLink: "https://wa.me/",
      offerName: template.name,
      offerDescription: template.description,
      benefits: template.benefits.join("\n"),
      testimonial: "",
      businessName: template.brand,
      address: "",
      socialLink: "",
      brandColor: template.colors.accent,
    },
    puckData: template.puckData ? cloneTemplateData(template.puckData) : null,
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
  };
}

function cloneTemplateData(data) {
  return JSON.parse(JSON.stringify(data));
}

window.InstanpageData = {
  TEMPLATE_CATALOG,
  PACKAGE_PLANS,
  recommendTemplates,
  localizeTemplate,
  getTemplateById,
  getPlanById,
  slugify,
  createDefaultProject,
  cloneTemplateData,
};
