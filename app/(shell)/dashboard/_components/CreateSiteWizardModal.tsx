"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Layers,
  Palette,
  Briefcase,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react";
import WizardTemplatePreview from "@/components/Landing/WizardTemplatePreview";

// ── COLOR PRESETS ──
export interface ColorPreset {
  id: string;
  name: string;
  badge: string;
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export const COLOR_PRESETS: ColorPreset[] = [
  {
    id: "modern-indigo",
    name: "Modern Indigo",
    badge: "Ebook & Digital",
    primary: "#4F46E5",
    secondary: "#6366F1",
    background: "#FFFFFF",
    text: "#0F172A",
  },
  {
    id: "editorial-camel",
    name: "Editorial Camel",
    badge: "Fashion & Boutique",
    primary: "#B38B6D",
    secondary: "#1A1918",
    background: "#F6F4F0",
    text: "#1A1918",
  },
  {
    id: "artisan-gold",
    name: "Artisan Gold",
    badge: "Café & Kuliner",
    primary: "#C9A876",
    secondary: "#E8DCC8",
    background: "#0B1424",
    text: "#F2EBDD",
  },
  {
    id: "emerald-fresh",
    name: "Emerald Fresh",
    badge: "Klinik & Medis",
    primary: "#10B981",
    secondary: "#065F46",
    background: "#FFFFFF",
    text: "#111827",
  },
  {
    id: "warm-terracotta",
    name: "Warm Terracotta",
    badge: "Pet Care & Warmth",
    primary: "#CD8560",
    secondary: "#2C1A0E",
    background: "#FAF8F5",
    text: "#2C2C2C",
  },
  {
    id: "forest-nature",
    name: "Forest Nature",
    badge: "Natural & Terpercaya",
    primary: "#1E5B3E",
    secondary: "#2F7D57",
    background: "#FAF8F1",
    text: "#1A1A1A",
  },
  {
    id: "ocean-blue",
    name: "Ocean Blue",
    badge: "Kredibel & Modern",
    primary: "#2563EB",
    secondary: "#1E40AF",
    background: "#FFFFFF",
    text: "#0F172A",
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    badge: "Premium & Elegan",
    primary: "#7C3AED",
    secondary: "#5B21B6",
    background: "#FAF5FF",
    text: "#1E1B4B",
  },
  {
    id: "modern-slate",
    name: "Modern Slate",
    badge: "Monokrom Bersih",
    primary: "#0F172A",
    secondary: "#475569",
    background: "#FFFFFF",
    text: "#0F172A",
  },
];

// ── TEMPLATE VERSIONS PER BUSINESS TYPE ──
export interface TemplateVersionOption {
  versionId: string;
  layoutId: string;
  name: string;
  badge: string;
  description: string;
  previewImage: string;
  tags: string[];
  features: string[];
}

export const BUSINESS_TYPE_OPTIONS = [
  {
    id: "klinik-hewan",
    name: "Klinik Hewan & Pet Care",
    icon: "🐾",
    badge: "3 Versi Template",
    description: "Untuk klinik hewan, dokter hewan, pet shop, grooming salon, & rawat inap anabul.",
    versionsCount: 3,
    available: true,
    versions: [
      {
        versionId: "v1",
        layoutId: "petcare",
        name: "Versi 1: Petcare Modern",
        badge: "Ceria & Ramah",
        description:
          "Desain hangat dan playful sangat cocok untuk petshop, salon grooming, dan praktik dokter hewan harian.",
        previewImage: "/assets/template_v1_preview.png",
        tags: ["Booking Grooming", "Konsultasi Online", "Ulasan Pemilik", "Dokter Slider"],
        features: [
          "Form janji temu jadwal dokter hewan & grooming WA",
          "Daftar paket perawatan & vaksinasi berkala",
          "Review & testimoni pemilik anabul nyata",
          "Cek jangkauan area home visit dokter",
        ],
      },
      {
        versionId: "v2",
        layoutId: "vetcare",
        name: "Versi 2: Vetcare Pro",
        badge: "Medis & Elegan",
        description:
          "Desain profesional dan kredibel khusus untuk klinik spesialis dokter hewan & rumah sakit hewan terpadu.",
        previewImage: "/assets/template_v3_preview.png",
        tags: ["Dokter Spesialis", "Fasilitas Medis", "Video Showcase", "Galeri Klinik"],
        features: [
          "Video showcase & profil tim dokter spesialis",
          "Carousel galeri fasilitas bedah & rawat inap",
          "Tabel jam praktik dokter & konsultasi medis",
          "Hotline kontak darurat terhubung langsung",
        ],
      },
      {
        versionId: "v3",
        layoutId: "anabul",
        name: "Versi 3: Anabul Clinic & Hospital",
        badge: "Layanan 24 Jam",
        description:
          "Desain komprehensif fokus pada unit darurat 24 jam, rawat inap, paket vaksinasi & operasi, serta reservasi WhatsApp cepat.",
        previewImage: "/assets/template_v2_preview.png",
        tags: ["Darurat 24 Jam", "Paket Rawat Inap", "Showcase Medis", "Booking Cepat"],
        features: [
          "Banner Hotline darurat 24 jam respons instan",
          "Paket lengkap sterilisasi, vaksin, & rawat inap",
          "Showcase keunggulan & sertifikasi tenaga medis",
          "Integrasi formulir pendaftaran konsultasi WhatsApp",
        ],
      },
    ] as TemplateVersionOption[],
  },
  {
    id: "klinik-gigi",
    name: "Klinik Gigi & Dental Care",
    icon: "🦷",
    badge: "2 Versi Template",
    description: "Untuk klinik gigi spesialis, ortodonti, scaling, penambalan, & perawatan estetik gigi.",
    versionsCount: 2,
    available: true,
    versions: [
      {
        versionId: "v1",
        layoutId: "classic",
        name: "Versi 1: Klinik Gigi Promo & Estetik",
        badge: "Medis & Higienis",
        description:
          "Desain bersih & higienis untuk promosi perawatan behel, scaling, penambalan, dan reservasi jadwal pasien.",
        previewImage: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
        tags: ["Form WA Booking", "Jadwal Dokter", "Before-After", "Katalog Layanan"],
        features: [
          "Form reservasi konsultasi & janji temu dokter gigi",
          "Katalog layanan estetik, behel, scaling & implan",
          "Profil dokter gigi bersertifikat & jadwal praktik",
          "Galeri ulasan & testimoni pasien nyata",
        ],
      },
      {
        versionId: "v2",
        layoutId: "smilecare",
        name: "Versi 2: SmileCare Dental Premium",
        badge: "Bento Grid & Estetik",
        description:
          "Desain modern berbasis bento grid, showcase dokter spesialis, galeri fasilitas klinik, review pasien bintang 5, & booking instan.",
        previewImage:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn",
        tags: ["Bento Grid", "Showcase Spesialis", "Galeri Interior", "Rating 4.9/5"],
        features: [
          "Bento grid keunggulan & sterilisasi klinik modern",
          "Katalog estetik, whitening, veneer, & pediatrik",
          "Showcase profil dokter spesialis & galeri foto klinik",
          "Ulasan pasien bintang 5 & formulir booking instan",
        ],
      },
    ] as TemplateVersionOption[],
  },
  {
    id: "kuliner",
    name: "Restoran & Artisan Cafe",
    icon: "☕",
    badge: "1 Versi Template",
    description: "Katalog menu hidangan estetik dan pemesanan meja WhatsApp.",
    versionsCount: 1,
    available: true,
    versions: [
      {
        versionId: "kuliner-v1",
        layoutId: "lumiere",
        name: "Versi 1: Lumière Café & Resto",
        badge: "Elegan & Cozy",
        description:
          "Desain dark-elegant bergaya artisan cafe dengan hero foto imersif, menu signature, galeri suasana, dan reservasi meja WhatsApp.",
        previewImage: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
        tags: ["Reservasi Meja", "Signature Menu", "Galeri Suasana", "Dark Elegant"],
        features: [
          "Hero foto imersif dengan overlay sinematik & scroll hint",
          "Katalog menu signature lengkap foto, deskripsi & harga",
          "Galeri suasana cafe & testimoni tamu bintang 5",
          "Reservasi meja instan via WhatsApp & form booking online",
        ],
      },
    ] as TemplateVersionOption[],
  },
  {
    id: "fashion",
    name: "Fashion & Lifestyle Boutique",
    icon: "👗",
    badge: "1 Versi Template",
    description: "Lookbook outfit modern & katalog busana terkini.",
    versionsCount: 1,
    available: true,
    versions: [
      {
        versionId: "fashion-v1",
        layoutId: "mode",
        name: "Versi 1: MODE. Atelier & Lookbook",
        badge: "Editorial Luxury",
        description:
          "Desain editorial fashion mewah dengan hero model portrait, circular badge, katalog produk New Drop, lookbook majalah, dan order WhatsApp.",
        previewImage: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
        tags: ["Lookbook Majalah", "Katalog New Drop", "WhatsApp Order", "Editorial Luxury"],
        features: [
          "Hero editorial berkelas dengan stempel lencana berputar & tipografi serif",
          "Katalog New Drop lengkap harga Rupiah, status badge, & varian warna",
          "Spread editorial lookbook asimetris ala majalah mode Vogue",
          "Promo seasonal drop countdown & order instan WhatsApp",
        ],
      },
    ] as TemplateVersionOption[],
  },
  {
    id: "ebook",
    name: "Produk Digital & Ebook",
    icon: "📖",
    badge: "1 Versi Template",
    description: "Halaman konversi tinggi untuk promosi buku, panduan PDF, & materi digital.",
    versionsCount: 1,
    available: true,
    versions: [
      {
        versionId: "ebook-v1",
        layoutId: "readly",
        name: "Versi 1: Readly Ebook & Digital Promo",
        badge: "Modern Editorial",
        description:
          "Desain modern editorial dengan hero 3D ebook mockup, silabus bab terstruktur, preview halaman, profil penulis, dan checkout WhatsApp.",
        previewImage: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
        tags: ["Ebook Mockup 3D", "Silabus Bab", "WhatsApp Order", "Modern Editorial"],
        features: [
          "Hero mockup 3D buku berdimensi realistis & pedestal platform",
          "Silabus bab terstruktur & estimasi waktu baca",
          "Preview komposisi layout halaman buku berformat PDF & ePub",
          "Box penawaran harga promo focal point & garansi 30 hari",
        ],
      },
    ] as TemplateVersionOption[],
  },
  {
    id: "webinar",
    name: "Webinar & Kelas Online",
    icon: "🎓",
    badge: "1 Versi Template",
    description: "Halaman konversi tinggi untuk live masterclass, bootcamp, & webinar interaktif.",
    versionsCount: 1,
    available: true,
    versions: [
      {
        versionId: "webinar-v1",
        layoutId: "webitalk",
        name: "Versi 1: WebiTalk — Live Webinar & Kelas Online",
        badge: "High Conversion",
        description:
          "Desain modern edukasi dengan hero grup pembicara, live badge, silabus 6 modul, rundown acara, bundle benefit, dan registrasi Early Bird.",
        previewImage: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
        tags: ["Live Zoom", "Grup Pembicara", "Silabus 6 Modul", "Early Bird Pass"],
        features: [
          "Hero komposisi 3 instruktur profesional dengan live badge & floating depth cards",
          "Silabus materi 6 modul terstruktur lengkap durasi & key takeaway",
          "Timeline agenda rundown acara interaktif & profil instruktur terverifikasi",
          "Box penawaran tiket Early Bird focal point & garansi 100% kepuasan",
        ],
      },
    ] as TemplateVersionOption[],
  },
];

// ── LAYOUT ALIGNMENT OPTIONS ──
export interface LayoutAlignmentOption {
  id: "left" | "center" | "right";
  name: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
}

export const LAYOUT_OPTIONS: LayoutAlignmentOption[] = [
  {
    id: "right",
    name: "Gambar di Kanan (Image Right)",
    badge: "Paling Populer",
    description:
      "Teks headline, deskripsi, dan tombol aksi di sebelah kiri; gambar mockup/visual di sebelah kanan. Alur baca natural.",
    icon: <AlignLeft className="w-5 h-5 text-emerald-600" />,
  },
  {
    id: "center",
    name: "Gambar di Tengah (Image Center)",
    badge: "Simetris & Fokus",
    description:
      "Headline, subjudul, foto visual, dan tombol CTA terpusat di tengah dengan visual simetris. Sangat kuat untuk fokus pesan utama.",
    icon: <AlignCenter className="w-5 h-5 text-emerald-600" />,
  },
  {
    id: "left",
    name: "Gambar di Kiri (Image Left)",
    badge: "Visual First",
    description:
      "Menonjolkan foto/visual di sebelah kiri terlebih dahulu sebelum mengajak pengunjung membaca penawaran di sebelah kanan.",
    icon: <AlignRight className="w-5 h-5 text-emerald-600" />,
  },
];

interface CreateSiteWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  initialBusinessType?: string;
  initialLayoutId?: string;
  showBrandingMark?: boolean;
}

export default function CreateSiteWizardModal({
  isOpen,
  onClose,
  onSuccess,
  initialBusinessType = "klinik-hewan",
  showBrandingMark = true,
}: CreateSiteWizardModalProps) {
  const router = useRouter();

  const t = useTranslations("Wizard");
  const safeT = (key: string, fallback: string) => {
    try {
      return t.has(key) ? t(key) : fallback;
    } catch {
      return fallback;
    }
  };

  const businessLabel = (id: string, fallback: string) => safeT(`business.${id}.name`, fallback);
  const businessDescription = (id: string, fallback: string) => safeT(`business.${id}.description`, fallback);
  const businessBadge = (id: string, fallback: string) => safeT(`business.${id}.badge`, fallback);
  const templateName = (layoutId: string, versionId: string, fallback: string) =>
    safeT(`templateByLayout.${layoutId}.name`, safeT(`versions.${versionId}.name`, fallback));
  const templateBadge = (layoutId: string, versionId: string, fallback: string) =>
    safeT(`templateByLayout.${layoutId}.badge`, safeT(`versions.${versionId}.badge`, fallback));
  const templateDescription = (layoutId: string, versionId: string, fallback: string) =>
    safeT(`templateByLayout.${layoutId}.description`, safeT(`versions.${versionId}.description`, fallback));
  const templateTags = (layoutId: string, fallback: string[]): string[] => {
    try {
      const raw = t.has(`templateByLayout.${layoutId}.tags`)
        ? t.raw(`templateByLayout.${layoutId}.tags`)
        : null;
      return Array.isArray(raw) ? (raw as string[]) : fallback;
    } catch {
      return fallback;
    }
  };
  const templateFeatures = (layoutId: string, fallback: string[]): string[] => {
    try {
      const raw = t.has(`templateByLayout.${layoutId}.features`)
        ? t.raw(`templateByLayout.${layoutId}.features`)
        : null;
      return Array.isArray(raw) ? (raw as string[]) : fallback;
    } catch {
      return fallback;
    }
  };

  // Wizard state
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Step 1: Business Type & Template Version
  const [businessType, setBusinessType] = useState<string>(initialBusinessType);
  const [selectedVersionId, setSelectedVersionId] = useState<string>("v1");
  const [siteTitle, setSiteTitle] = useState<string>("");

  // Step 2: Layout
  const [selectedLayoutAlignment, setSelectedLayoutAlignment] = useState<"left" | "center" | "right">("right");

  // Step 3: Color Palette
  const [selectedPresetId, setSelectedPresetId] = useState<string>("warm-terracotta");
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [customPrimary, setCustomPrimary] = useState<string>("#CD8560");
  const [customSecondary, setCustomSecondary] = useState<string>("#2C1A0E");
  const [customBg, setCustomBg] = useState<string>("#FAF8F5");

  // Lightbox Preview Modal
  const [previewVersion, setPreviewVersion] = useState<TemplateVersionOption | null>(null);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Active business type config
  const currentBusinessObj =
    BUSINESS_TYPE_OPTIONS.find((b) => b.id === businessType) || BUSINESS_TYPE_OPTIONS[0];

  // Active version config
  const currentVersionObj =
    currentBusinessObj.versions.find((v) => v.versionId === selectedVersionId) ||
    currentBusinessObj.versions[0] ||
    BUSINESS_TYPE_OPTIONS[0].versions[0];

  // Current effective colors
  const activePreset = COLOR_PRESETS.find((p) => p.id === selectedPresetId) || COLOR_PRESETS[0];
  const effectivePrimary = isCustomColor ? customPrimary : activePreset.primary;
  const effectiveSecondary = isCustomColor ? customSecondary : activePreset.secondary;
  const effectiveBg = isCustomColor ? customBg : activePreset.background;

  // Handle Business Type Change
  const handleSelectBusinessType = (bizId: string) => {
    setBusinessType(bizId);
    setSelectedVersionId(
      bizId === "kuliner"
        ? "kuliner-v1"
        : bizId === "fashion"
        ? "fashion-v1"
        : bizId === "ebook"
        ? "ebook-v1"
        : bizId === "webinar"
        ? "webinar-v1"
        : "v1"
    );
    if (bizId === "kuliner") {
      setSelectedPresetId("artisan-gold");
    } else if (bizId === "fashion") {
      setSelectedPresetId("editorial-camel");
    } else if (bizId === "ebook") {
      setSelectedPresetId("modern-indigo");
    } else if (bizId === "webinar") {
      setSelectedPresetId("ocean-blue");
    } else if (bizId === "klinik-gigi") {
      setSelectedPresetId("emerald-fresh");
    } else {
      setSelectedPresetId("warm-terracotta");
    }
    if (
      !siteTitle ||
      siteTitle.startsWith("Klinik") ||
      siteTitle.startsWith("Sahabat") ||
      siteTitle.startsWith("Healthy") ||
      siteTitle.startsWith("Lumière") ||
      siteTitle.startsWith("MODE.") ||
      siteTitle.startsWith("Readly") ||
      siteTitle.startsWith("WebiTalk")
    ) {
      const fallbacks: Record<string, string> = {
        "klinik-hewan": "Klinik Hewan Sahabat",
        "klinik-gigi": "Klinik Gigi Sehat",
        kuliner: "Lumière Café & Resto",
        fashion: "MODE. Atelier Boutique",
        ebook: "Readly Ebooks",
        webinar: "WebiTalk Masterclass",
      };
      if (fallbacks[bizId]) {
        setSiteTitle(safeT(`defaultSiteTitles.${bizId}`, fallbacks[bizId]));
      }
    }
  };

  // Submit Handler
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    const fallbackTitles: Record<string, string> = {
      "klinik-hewan": "Klinik Hewan Sahabat",
      "klinik-gigi": "Klinik Gigi Sehat",
      kuliner: "Lumière Café & Resto",
      fashion: "MODE. Atelier Boutique",
      ebook: "Readly Ebooks",
      webinar: "WebiTalk Masterclass",
    };

    const titleToUse =
      siteTitle.trim() ||
      safeT(
        `defaultSiteTitles.${businessType}`,
        fallbackTitles[businessType] || safeT("defaultSiteTitle", "Situs Saya")
      );

    const layoutIdToUse = currentVersionObj.layoutId || "petcare";

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: titleToUse,
          businessTypeId: businessType,
          layoutId: layoutIdToUse,
          themeId: activePreset.id,
          themeOverrides: {
            primary: effectivePrimary,
            secondary: effectiveSecondary,
            background: effectiveBg,
            layoutAlignment: selectedLayoutAlignment,
            templateVersion: selectedVersionId,
          },
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        if (res.status === 402 || json.error?.code === "QUOTA_EXCEEDED") {
          if (onClose) onClose();
          router.push("/choose-plan");
          return;
        }
        throw new Error(json.error?.message || safeT("createFailed", "Gagal membuat landing page"));
      }

      if (onSuccess) onSuccess();
      onClose();
      router.push(`/editor/${json.data.id}`);
    } catch (err: unknown) {
      console.error("Create site wizard error:", err);
      setSubmitError(
        err instanceof Error ? err.message : safeT("createError", "Terjadi kesalahan saat membuat landing page.")
      );
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-t-3xl sm:rounded-3xl w-full max-w-4xl max-h-[95dvh] sm:max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200">
          {/* ── TOP HEADER / PROGRESS BAR ── */}
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[var(--line)] bg-[var(--surface-soft)]/50 shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-[11px] font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">{safeT("wizardTitle", "WIZARD PEMBUATAN LANDING PAGE")}</span>
                </span>
                <h2 className="text-sm sm:text-xl md:text-2xl font-black text-[var(--ink)] tracking-tight mt-0.5 leading-tight">
                  {currentStep === 1 && safeT("step1TitleModal", "Langkah 1: Pilih Jenis Bisnis & Template")}
                  {currentStep === 2 && safeT("step2TitleModal", "Langkah 2: Tentukan Pilihan Layout")}
                  {currentStep === 3 && safeT("step3TitleModal", "Langkah 3: Pilih Skema Warna & Gaya")}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="p-1.5 sm:p-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0 mt-0.5"
                title={safeT("closeWizard", "Tutup Wizard")}
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Step Progress Indicators */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 md:gap-4 mt-4 sm:mt-5">
              {/* Step 1 Pill */}
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className={`text-left p-2 sm:p-2.5 rounded-xl border transition flex items-center gap-1.5 sm:gap-2.5 cursor-pointer ${
                  currentStep === 1
                    ? "border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/20"
                    : currentStep > 1
                    ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-600"
                    : "border-[var(--line)] bg-[var(--surface)] opacity-50"
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black shrink-0 ${
                    currentStep > 1
                      ? "bg-emerald-600 text-white"
                      : currentStep === 1
                      ? "bg-emerald-600 text-white"
                      : "bg-[var(--surface-soft)] text-[var(--muted)]"
                  }`}
                >
                  {currentStep > 1 ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : "1"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] sm:text-xs font-bold truncate">
                    <span className="sm:hidden">{safeT("pillBiz", "Bisnis")}</span>
                    <span className="hidden sm:inline">{safeT("pillBizFull", "Jenis Bisnis")}</span>
                  </div>
                  <div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillBizDesc", "Template & Versi")}</div>
                </div>
              </button>

              {/* Step 2 Pill */}
              <button
                type="button"
                onClick={() => currentStep > 2 && setCurrentStep(2)}
                className={`text-left p-2 sm:p-2.5 rounded-xl border transition flex items-center gap-1.5 sm:gap-2.5 ${
                  currentStep === 2
                    ? "border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/20 cursor-pointer"
                    : currentStep > 2
                    ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-600 cursor-pointer"
                    : "border-[var(--line)] bg-[var(--surface)] opacity-50 cursor-default"
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black shrink-0 ${
                    currentStep > 2
                      ? "bg-emerald-600 text-white"
                      : currentStep === 2
                      ? "bg-emerald-600 text-white"
                      : "bg-[var(--surface-soft)] text-[var(--muted)]"
                  }`}
                >
                  {currentStep > 2 ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : "2"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] sm:text-xs font-bold truncate">
                    <span className="sm:hidden">{safeT("pillLayout", "Layout")}</span>
                    <span className="hidden sm:inline">{safeT("pillLayoutFull", "Pilihan Layout")}</span>
                  </div>
                  <div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillLayoutDesc", "Tata Letak Hero")}</div>
                </div>
              </button>

              {/* Step 3 Pill */}
              <button
                type="button"
                className={`text-left p-2 sm:p-2.5 rounded-xl border transition flex items-center gap-1.5 sm:gap-2.5 ${
                  currentStep === 3
                    ? "border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/20 cursor-pointer"
                    : "border-[var(--line)] bg-[var(--surface)] opacity-50 cursor-default"
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black shrink-0 ${
                    currentStep === 3
                      ? "bg-emerald-600 text-white"
                      : "bg-[var(--surface-soft)] text-[var(--muted)]"
                  }`}
                >
                  3
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] sm:text-xs font-bold truncate">
                    <span className="sm:hidden">{safeT("pillColor", "Warna")}</span>
                    <span className="hidden sm:inline">{safeT("pillColorFull", "Pilihan Warna")}</span>
                  </div>
                  <div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillColorDesc", "Palet & Preview")}</div>
                </div>
              </button>
            </div>
          </div>

          {/* ── SCROLLABLE CONTENT BODY ── */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 sm:space-y-6">
            {submitError && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 text-xs font-bold flex items-center gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* ========================================================= */}
            {/* STEP 1: PILIHAN JENIS BISNIS & VERSI TEMPLATE             */}
            {/* ========================================================= */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Title Input */}
                <div className="bg-[var(--surface-soft)] p-4 rounded-2xl border border-[var(--line)] space-y-2">
                  <label className="block text-xs font-black uppercase tracking-wider text-[var(--ink)]">
                    {safeT("siteTitleLabel", "Judul / Nama Landing Page")}
                  </label>
                  <input
                    type="text"
                    value={siteTitle}
                    onChange={(e) => setSiteTitle(e.target.value)}
                    placeholder={
                      businessType === "klinik-hewan"
                        ? safeT("petTitlePlaceholder", "Contoh: Klinik Hewan Pet Care Sahabat")
                        : businessType === "kuliner"
                        ? safeT("cafeTitlePlaceholder", "Contoh: Lumière Café & Resto")
                        : safeT("dentalTitlePlaceholder", "Contoh: Klinik Gigi Senyum Sehat")
                    }
                    className="w-full px-4 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl text-xs font-semibold outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
                  />
                  <p className="text-[11px] text-[var(--muted)]">
                    {safeT("siteTitleHint", "Nama ini akan menjadi judul utama halaman dan dapat diubah kapan saja di editor.")}
                  </p>
                </div>

                {/* Business Type Selector */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-[var(--muted)] mb-3 flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-500" />
                    {safeT("businessCategory", "Pilih Kategori Bisnis")}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {BUSINESS_TYPE_OPTIONS.map((biz) => {
                      const isSelected = businessType === biz.id;
                      return (
                        <button
                          key={biz.id}
                          type="button"
                          disabled={!biz.available}
                          onClick={() => handleSelectBusinessType(biz.id)}
                          className={`group text-left p-4 rounded-2xl border-2 transition-all flex items-start justify-between gap-3 ${
                            !biz.available
                              ? "border-[var(--line)] bg-[var(--surface-soft)] opacity-40 cursor-not-allowed"
                              : isSelected
                              ? "border-emerald-500 bg-emerald-500/5 ring-4 ring-emerald-500/10 shadow-sm cursor-pointer"
                              : "border-[var(--line)] bg-[var(--surface)] hover:border-emerald-500/40 hover:bg-[var(--surface-soft)] cursor-pointer"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{biz.icon}</span>
                              <h4 className="text-sm font-black text-[var(--ink)]">{businessLabel(biz.id, biz.name)}</h4>
                            </div>
                            <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                              {businessDescription(biz.id, biz.description)}
                            </p>
                          </div>

                          <span
                            className={`text-[10px] font-black px-2.5 py-1 rounded-full shrink-0 ${
                              biz.available
                                ? isSelected
                                  ? "bg-emerald-600 text-white"
                                  : "bg-[var(--surface-soft)] text-emerald-600 border border-emerald-500/30"
                                : "bg-slate-200 text-slate-500"
                            }`}
                          >
                            {biz.versionsCount > 0 
                              ? `${biz.versionsCount} ${safeT("templateVersionsBadge", "Versi Template")}` 
                              : businessBadge(biz.id, biz.badge)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-selector Template Versions */}
                {currentBusinessObj.versions.length > 0 && (
                  <div className="pt-2 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black uppercase tracking-wider text-[var(--muted)] flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-emerald-500" />
                        {safeT("chooseTemplateVersion", "Pilih Versi Template")} {businessLabel(currentBusinessObj.id, currentBusinessObj.name)} ({currentBusinessObj.versions.length} {safeT("choices", "Pilihan")})
                      </h3>
                      <span className="text-[11px] text-emerald-600 font-bold">
                        {safeT("chooseOneToStart", "Pilih salah satu versi untuk mulai")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentBusinessObj.versions.map((ver) => {
                        const isSelectedVersion = selectedVersionId === ver.versionId;
                        return (
                          <div
                            key={ver.versionId}
                            onClick={() => setSelectedVersionId(ver.versionId)}
                            className={`group relative flex flex-col justify-between rounded-2xl bg-[var(--surface)] border-2 overflow-hidden transition-all duration-200 cursor-pointer ${
                              isSelectedVersion
                                ? "border-emerald-500 ring-4 ring-emerald-500/10 shadow-lg scale-[1.01]"
                                : "border-[var(--line)] hover:border-emerald-500/40 hover:shadow-md"
                            }`}
                          >
                            {/* Thumbnail Preview with Quick Lightbox Trigger */}
                            <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-900 border-b border-[var(--line)]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={ver.previewImage}
                                alt={templateName(ver.layoutId, ver.versionId, ver.name)}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                                }}
                              />

                              {/* Version Badge */}
                              <div className="absolute top-2.5 left-2.5 z-10">
                                <span className="px-2.5 py-0.5 text-[10px] font-black rounded-full bg-black/75 text-white backdrop-blur-md border border-white/20">
                                  {templateBadge(ver.layoutId, ver.versionId, ver.badge)}
                                </span>
                              </div>

                              {/* Active Checkmark Badge */}
                              {isSelectedVersion && (
                                <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </div>
                              )}

                              {/* Hover Preview Button */}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewVersion(ver);
                                  }}
                                  className="px-3 py-1.5 rounded-xl bg-white !text-slate-950 dark:!text-slate-950 font-bold text-xs shadow-lg flex items-center gap-1.5 cursor-pointer hover:bg-slate-100 active:scale-95 transition"
                                  style={{ color: "#090d16" }}
                                >
                                  <Eye className="w-3.5 h-3.5 !text-slate-950 dark:!text-slate-950 shrink-0" style={{ color: "#090d16" }} />
                                  <span className="!text-slate-950 dark:!text-slate-950 font-bold" style={{ color: "#090d16" }}>{safeT("viewPreview", "Lihat Preview")}</span>
                                </button>
                              </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                              <div className="space-y-1.5">
                                <h4 className="text-xs font-black text-[var(--ink)]">{templateName(ver.layoutId, ver.versionId, ver.name)}</h4>
                                <p className="text-[11px] text-[var(--muted)] leading-relaxed line-clamp-2">
                                  {templateDescription(ver.layoutId, ver.versionId, ver.description)}
                                </p>
                              </div>

                              {/* Tags */}
                              <div className="flex flex-wrap gap-1 pt-1">
                                {templateTags(ver.layoutId, ver.tags).slice(0, 3).map((tagItem) => (
                                  <span
                                    key={tagItem}
                                    className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]"
                                  >
                                    {tagItem}
                                  </span>
                                ))}
                              </div>

                              {/* Action Row */}
                              <div className="pt-2.5 border-t border-[var(--line)] flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewVersion(ver);
                                  }}
                                  className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" /> {safeT("preview", "Preview")}
                                </button>
                                <span
                                  className={`text-[11px] font-bold ${
                                    isSelectedVersion ? "text-emerald-600" : "text-[var(--muted)]"
                                  }`}
                                >
                                  {isSelectedVersion ? safeT("selected", "✓ Terpilih") : safeT("choose", "Pilih")}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* STEP 2: PILIHAN LAYOUT (LAYOUT ALIGNMENT)                  */}
            {/* ========================================================= */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-[var(--muted)] mb-1">
                    {safeT("layoutAlignmentLabel", "Susunan Tata Letak (Hero & Konten Utama)")}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {safeT("layoutAlignmentHint", "Pilih penataan visual dan posisi konten headline yang paling cocok untuk gaya promosi Anda.")}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
                  {LAYOUT_OPTIONS.map((layout) => {
                    const isSelectedLayout = selectedLayoutAlignment === layout.id;
                    return (
                      <button
                        key={layout.id}
                        type="button"
                        onClick={() => setSelectedLayoutAlignment(layout.id)}
                        className={`group text-left p-5 rounded-2xl border-2 transition-all flex flex-col justify-between cursor-pointer space-y-4 ${
                          isSelectedLayout
                            ? "border-emerald-500 bg-emerald-500/5 ring-4 ring-emerald-500/10 shadow-lg scale-[1.01]"
                            : "border-[var(--line)] bg-[var(--surface)] hover:border-emerald-500/40 hover:shadow-md"
                        }`}
                      >
                        {/* Wireframe Diagram Representation */}
                        <div className="w-full aspect-16/10 rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex flex-col justify-between overflow-hidden shadow-inner">
                          {/* Mini Header Bar */}
                          <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5">
                            <div className="w-8 h-2 rounded bg-emerald-400/80" />
                            <div className="flex gap-1">
                              <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                              <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                              <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                            </div>
                          </div>

                          {/* Mini Hero Content Wireframe */}
                          {layout.id === "left" && (
                            <div className="grid grid-cols-2 gap-2 items-center flex-1 py-1">
                              <div className="w-full h-12 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center">
                                <span className="text-[9px] text-emerald-300 font-bold">Image</span>
                              </div>
                              <div className="space-y-1.5">
                                <div className="w-12 h-1.5 rounded-full bg-emerald-500/80" />
                                <div className="w-full h-2.5 rounded bg-white" />
                                <div className="w-3/4 h-2 rounded bg-slate-400" />
                                <div className="w-10 h-3 rounded-md bg-emerald-500 mt-1" />
                              </div>
                            </div>
                          )}

                          {layout.id === "center" && (
                            <div className="flex flex-col items-center justify-center flex-1 py-1 text-center space-y-1.5">
                              <div className="w-10 h-1.5 rounded-full bg-emerald-500/80 mx-auto" />
                              <div className="w-4/5 h-2.5 rounded bg-white mx-auto" />
                              <div className="w-3/5 h-2 rounded bg-slate-400 mx-auto" />
                              <div className="w-12 h-3 rounded-md bg-emerald-500 mx-auto" />
                            </div>
                          )}

                          {layout.id === "right" && (
                            <div className="grid grid-cols-2 gap-2 items-center flex-1 py-1">
                              <div className="space-y-1.5">
                                <div className="w-12 h-1.5 rounded-full bg-emerald-500/80" />
                                <div className="w-full h-2.5 rounded bg-white" />
                                <div className="w-3/4 h-2 rounded bg-slate-400" />
                                <div className="w-10 h-3 rounded-md bg-emerald-500 mt-1" />
                              </div>
                              <div className="w-full h-12 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center">
                                <span className="text-[9px] text-emerald-300 font-bold">Image</span>
                              </div>
                            </div>
                          )}

                          {/* Mini 3-columns feature boxes */}
                          <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-800">
                            <div className="h-2 rounded bg-slate-800" />
                            <div className="h-2 rounded bg-slate-800" />
                            <div className="h-2 rounded bg-slate-800" />
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {layout.icon}
                              <h4 className="text-xs font-black text-[var(--ink)]">{safeT(`layouts.${layout.id}.name`, layout.name)}</h4>
                            </div>
                            {isSelectedLayout && (
                              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                            {safeT(`layouts.${layout.id}.badge`, layout.badge)}
                          </span>
                          <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                            {safeT(`layouts.${layout.id}.description`, layout.description)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* ── REAL-TIME INTERACTIVE LIVE MINI PREVIEW FOR STEP 2 ── */}
                <div className="space-y-2 pt-2 border-t border-[var(--line)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                      {(() => {
                        const alignmentText =
                          selectedLayoutAlignment === "left"
                            ? safeT("alignmentLeft", "Gambar di Kiri")
                            : selectedLayoutAlignment === "center"
                            ? safeT("alignmentCenter", "Gambar di Tengah")
                            : safeT("alignmentRight", "Gambar di Kanan");
                        return t.has("liveLayoutPreview")
                          ? t("liveLayoutPreview", { alignment: alignmentText })
                          : `Live Preview Tata Letak (${alignmentText})`;
                      })()}
                    </span>
                    <span className="text-[10px] text-[var(--muted)] font-medium">
                      {safeT("layoutLabel", "Layout")}: <strong className="capitalize">{selectedLayoutAlignment}</strong> · {safeT("templateLabel", "Template")}:{" "}
                      <strong>{templateName(currentVersionObj.layoutId, currentVersionObj.versionId, currentVersionObj.name)}</strong>
                    </span>
                  </div>

                  <WizardTemplatePreview
                    businessType={businessType}
                    templateVersionId={selectedVersionId}
                    layoutAlignment={selectedLayoutAlignment}
                    siteTitle={siteTitle}
                    primaryColor={effectivePrimary}
                    secondaryColor={effectiveSecondary}
                    backgroundColor={effectiveBg}
                    showBrandingMark={showBrandingMark}
                  />
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* STEP 3: PEMILIHAN WARNA (PALETTE & LIVE PREVIEW)          */}
            {/* ========================================================= */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-[var(--muted)] mb-1 flex items-center gap-2">
                    <Palette className="w-3.5 h-3.5 text-emerald-500" />
                    {safeT("colorSchemeModalLabel", "Pilih Skema Warna Brand")}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {safeT("colorSchemeModalHint", "Pilih palet warna siap pakai atau kustomisasi warna Primary (tombol/aksen), Secondary (badge), dan Background (latar).")}
                  </p>
                </div>

                {/* Preset Palettes Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {COLOR_PRESETS.map((preset) => {
                    const isSelected = !isCustomColor && selectedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setIsCustomColor(false);
                          setSelectedPresetId(preset.id);
                        }}
                        className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2.5 ${
                          isSelected
                            ? "border-emerald-500 bg-emerald-500/5 ring-4 ring-emerald-500/10 shadow-md"
                            : "border-[var(--line)] bg-[var(--surface)] hover:border-emerald-500/40 hover:bg-[var(--surface-soft)]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[var(--ink)]">{safeT(`colors.${preset.id}.name`, preset.name)}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />}
                        </div>

                        {/* Swatches Swatch */}
                        <div className="flex items-center gap-1.5">
                          <div
                            className="w-6 h-6 rounded-full border border-black/10 shadow-xs"
                            style={{ backgroundColor: preset.primary }}
                            title={`Primary: ${preset.primary}`}
                          />
                          <div
                            className="w-6 h-6 rounded-full border border-black/10 shadow-xs"
                            style={{ backgroundColor: preset.secondary }}
                            title={`Secondary: ${preset.secondary}`}
                          />
                          <div
                            className="w-6 h-6 rounded-full border border-black/10 shadow-xs"
                            style={{ backgroundColor: preset.background }}
                            title={`Background: ${preset.background}`}
                          />
                        </div>

                        <span className="text-[10px] text-[var(--muted)] font-medium">
                          {safeT(`colors.${preset.id}.badge`, preset.badge)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Toggle & Pickers */}
                <div className="p-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="customColorToggle"
                        checked={isCustomColor}
                        onChange={(e) => setIsCustomColor(e.target.checked)}
                        className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <label
                        htmlFor="customColorToggle"
                        className="text-xs font-black text-[var(--ink)] cursor-pointer"
                      >
                        {safeT("customColorsModal", "Gunakan Kustom Warna Sendiri (Custom Color Picker)")}
                      </label>
                    </div>
                    {isCustomColor && (
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                        {safeT("customModeActive", "Mode Kustom Aktif")}
                      </span>
                    )}
                  </div>

                  {isCustomColor && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 animate-in fade-in">
                      {/* Primary Color Picker */}
                      <div className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                        <label className="text-[11px] font-bold text-[var(--ink)] block">
                          {safeT("primaryColor", "Warna Utama (Primary)")}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={customPrimary}
                            onChange={(e) => setCustomPrimary(e.target.value)}
                            className="w-8 h-8 rounded-lg cursor-pointer border-0 bg-transparent"
                          />
                          <input
                            type="text"
                            value={customPrimary}
                            onChange={(e) => setCustomPrimary(e.target.value)}
                            className="w-full px-2 py-1 text-xs font-mono font-bold rounded-lg border border-[var(--line)] uppercase bg-[var(--surface-soft)]"
                          />
                        </div>
                      </div>

                      {/* Secondary Color Picker */}
                      <div className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                        <label className="text-[11px] font-bold text-[var(--ink)] block">
                          {safeT("secondaryColor", "Warna Pendukung (Secondary)")}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={customSecondary}
                            onChange={(e) => setCustomSecondary(e.target.value)}
                            className="w-8 h-8 rounded-lg cursor-pointer border-0 bg-transparent"
                          />
                          <input
                            type="text"
                            value={customSecondary}
                            onChange={(e) => setCustomSecondary(e.target.value)}
                            className="w-full px-2 py-1 text-xs font-mono font-bold rounded-lg border border-[var(--line)] uppercase bg-[var(--surface-soft)]"
                          />
                        </div>
                      </div>

                      {/* Background Color Picker */}
                      <div className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-1.5">
                        <label className="text-[11px] font-bold text-[var(--ink)] block">
                          {safeT("backgroundColor", "Latar Belakang (BG)")}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={customBg}
                            onChange={(e) => setCustomBg(e.target.value)}
                            className="w-8 h-8 rounded-lg cursor-pointer border-0 bg-transparent"
                          />
                          <input
                            type="text"
                            value={customBg}
                            onChange={(e) => setCustomBg(e.target.value)}
                            className="w-full px-2 py-1 text-xs font-mono font-bold rounded-lg border border-[var(--line)] uppercase bg-[var(--surface-soft)]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── REAL-TIME INTERACTIVE LIVE MINI PREVIEW ── */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                      {safeT("livePreviewSelected", "Live Preview Template Sesuai Pilihan Anda")}
                    </span>
                    <span className="text-[10px] text-[var(--muted)] font-medium">
                      {safeT("layoutLabel", "Layout")}: <strong className="capitalize">{selectedLayoutAlignment}</strong> · {safeT("templateLabel", "Template")}:{" "}
                      <strong>{templateName(currentVersionObj.layoutId, currentVersionObj.versionId, currentVersionObj.name)}</strong>
                    </span>
                  </div>

                  <WizardTemplatePreview
                    businessType={businessType}
                    templateVersionId={selectedVersionId}
                    layoutAlignment={selectedLayoutAlignment}
                    siteTitle={siteTitle}
                    primaryColor={effectivePrimary}
                    secondaryColor={effectiveSecondary}
                    backgroundColor={effectiveBg}
                    showBrandingMark={showBrandingMark}
                  />
                </div>
              </div>
            )}
          </div>

          {/* ── FOOTER NAVIGATION CONTROLS ── */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-[var(--line)] bg-[var(--surface-soft)]/60 flex items-center justify-between gap-2 shrink-0">
            {currentStep > 1 ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setCurrentStep((s) => (s - 1) as 1 | 2 | 3)}
                className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 sm:gap-2 cursor-pointer transition"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="sm:hidden">{safeT("previous", "Kembali")}</span>
                <span className="hidden sm:inline">{safeT("previousFull", "Sebelumnya")}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer transition"
              >
                {safeT("cancel", "Batal")}
              </button>
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => (s + 1) as 1 | 2 | 3)}
                className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 sm:gap-2 shadow-md transition cursor-pointer active:scale-95"
              >
                <span className="sm:hidden">{safeT("next", "Lanjut")}</span>
                <span className="hidden sm:inline">{currentStep === 1 ? safeT("continueLayout", "Lanjut ke Layout") : safeT("continueColors", "Lanjut ke Warna")}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleFinalSubmit}
                className="px-4 sm:px-7 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 sm:gap-2 shadow-lg transition cursor-pointer disabled:opacity-50 active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                    <span className="sm:hidden">{safeT("preparing", "Menyiapkan...")}</span>
                    <span className="hidden sm:inline">{safeT("preparingFull", "Menyiapkan Editor...")}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="sm:hidden">{safeT("createSite", "Buat Situs →")}</span>
                    <span className="hidden sm:inline">{safeT("createAndOpenEditor", "Buat & Buka Editor Situs →")}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── FULLSCREEN LIGHTBOX PREVIEW MODAL ── */}
      {previewVersion && (
        <div className="fixed inset-0 z-[250] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 animate-in fade-in duration-150">
          <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-t-3xl sm:rounded-3xl w-full max-w-4xl max-h-[95dvh] sm:max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-150">
            {/* Header */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[var(--line)] flex items-center justify-between shrink-0 bg-[var(--surface-soft)]">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-600 uppercase block">
                  {templateBadge(previewVersion.layoutId, previewVersion.versionId, previewVersion.badge)}
                </span>
                <h3 className="text-base sm:text-lg font-black text-[var(--ink)]">
                  {templateName(previewVersion.layoutId, previewVersion.versionId, previewVersion.name)}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewVersion(null)}
                className="p-1.5 sm:p-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5 flex-1">
              <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--line)] bg-slate-950 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewVersion.previewImage}
                  alt={templateName(previewVersion.layoutId, previewVersion.versionId, previewVersion.name)}
                  className="w-full h-auto object-contain max-h-[45vh] sm:max-h-[55vh] mx-auto"
                />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  {safeT("templateDescription", "Deskripsi Template")}
                </h4>
                <p className="text-xs text-[var(--ink)] leading-relaxed">
                  {templateDescription(previewVersion.layoutId, previewVersion.versionId, previewVersion.description)}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  {safeT("featuresAndComponents", "Fitur & Komponen Siap Pakai")}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {templateFeatures(previewVersion.layoutId, previewVersion.features).map((feat) => (
                    <div
                      key={feat}
                      className="p-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-[var(--line)] bg-[var(--surface-soft)] flex items-center justify-end gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewVersion(null)}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer"
              >
                {safeT("closePreview", "Tutup Preview")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedVersionId(previewVersion.versionId);
                  setPreviewVersion(null);
                }}
                className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{safeT("chooseThisTemplate", "Pilih Template Ini")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
