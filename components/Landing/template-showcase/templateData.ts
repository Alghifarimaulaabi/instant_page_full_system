export interface TemplateItem {
  id: string;
  category: string;
  title: string;
  badge: string;
  description: string;
  features: string[];
  imageSrc: string;
  ctaText: string;
  ctaHref: string;
}

export const CATEGORIES = [
  "Semua",
  "Klinik",
  "Event",
  "Ebook",
  "Webinar",
  "Cafe & Resto",
  "Fashion",
] as const;

export type CategoryType = (typeof CATEGORIES)[number];

export const TEMPLATE_ITEMS: TemplateItem[] = [
  {
    id: "klinik-hewan",
    category: "Klinik",
    title: "Klinik Veterinary & Animal Care",
    badge: "Populer untuk Layanan Kesehatan",
    description:
      "Desain bersih dan terpercaya khusus untuk klinik hewan, dokter hewan mandiri, atau layanan perawatan hewan peliharaan.",
    features: [
      "Form janji temu & jadwal konsultasi direct WhatsApp",
      "Showcase dokter & tim medis profesional",
      "Daftar harga paket perawatan & vaksinasi",
      "Galeri foto fasilitas & review pemilik hewan",
    ],
    imageSrc: "/assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=klinik-hewan",
  },
  {
    id: "event-festival",
    category: "Event",
    title: "Concert & Festival Ticket Landing Page",
    badge: "Konversi Tiket Tinggi",
    description:
      "Layout dinamis dan atraktif untuk konser musik, pameran, festival, atau gathering komersial dengan fokus penualan tiket.",
    features: [
      "Integrasi tombol registrasi & beli tiket",
      "Showcase line-up performer & guest star",
      "Rundown acara & petunjuk lokasi Google Maps",
      "Widget hitung mundur (countdown) launching acara",
    ],
    imageSrc: "/assets/themes_thumbs/tema-event-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=event-festival",
  },
  {
    id: "ebook-sales",
    category: "Ebook",
    title: "Digital Ebook & Lead Magnet Showcase",
    badge: "Best Seller Produk Digital",
    description:
      "Formatisasi khusus untuk penulis, mentor, atau marketer yang menjual buku digital, panduan PDF, atau materi pembelajaran.",
    features: [
      "Preview daftar isi & sampel bab gratis",
      "Form Instant Download / Lead Capture",
      "Ulasan & testimoni nyata dari pembaca",
      "Integrasi sistem pembayaran instan",
    ],
    imageSrc: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=ebook-sales",
  },
  {
    id: "webinar-masterclass",
    category: "Webinar",
    title: "Exclusive Webinar & Online Workshop",
    badge: "Rekomendasi Educator & Mentor",
    description:
      "Halaman pendaftaran kelas online atau webinar profesional yang siap mengumpulkan ratusan peserta secara langsung.",
    features: [
      "Profil pembicara & pengalaman profesional",
      "Silabus & poin manfaat yang dipelajari",
      "Indikator sisa kuota & tempat terbatas",
      "Form registrasi cepat dengan konfirmasi otomatis",
    ],
    imageSrc: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=webinar-masterclass",
  },
  {
    id: "cafe-resto",
    category: "Cafe & Resto",
    title: "Artisan Cafe & Gourmet Restaurant",
    badge: "Favorit Bisnis Kuliner",
    description:
      "Tampilan estetik dan menggugah selera untuk kafe, resto, warung kopi, atau usaha katering dengan katalog menu interaktif.",
    features: [
      "Katalog menu signature lengkap dengan harga",
      "Tombol reservasi meja langsung via WhatsApp",
      "Galeri interior, suasana tempat, & foto hidangan",
      "Lokasi jelas, peta interaktif, & jam operasional",
    ],
    imageSrc: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=cafe-resto",
  },
  {
    id: "fashion-store",
    category: "Fashion",
    title: "Urban Apparel & Lookbook Collection",
    badge: "Desain Modern & Aesthetic",
    description:
      "Optimalkan brand fashion, clothing line, busana Muslim, atau toko sepatu Anda dengan visual lookbook yang elegan.",
    features: [
      "Grid lookbook koleksi outfit terbaru",
      "Highlight produk best seller & promo terbatas",
      "Fitur Quick Order via Chat WhatsApp",
      "Review pelanggan & feed Instagram terintegrasi",
    ],
    imageSrc: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=fashion-store",
  },
  {
    id: "klinik-gigi",
    category: "Klinik",
    title: "Dental Clinic & Oral Health Care",
    badge: "Klinik Gigi & Dokter Spesialis",
    description:
      "Desain khusus klinik spesialis gigi & estotika. Membantu pasien melakukan appointment reservasi dokter dengan mudah.",
    features: [
      "Pilihan layanan perawatan & konsultasi gigi",
      "Daftar dokter spesialis beserta jadwal praktik",
      "Sebelum & sesudah (Before & After) perawatan",
      "Lokasi klinik & tombol hubungi pendaftaran",
    ],
    imageSrc: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    ctaText: "Coba Template",
    ctaHref: "/wizard?template=klinik-gigi",
  },
];
