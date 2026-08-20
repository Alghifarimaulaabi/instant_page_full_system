"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Package,
  Sparkles,
  Calendar,
  GraduationCap,
  Megaphone,
  MessageSquare,
  ShoppingCart,
  CalendarCheck,
  Ticket,
  Eye,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Loader2,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useWizardStore, BusinessTypeChoice, GoalChoice } from "@/lib/store/wizard-store";
import {
  TEMPLATES,
  Template,
  getRecommendedTemplates,
  getTemplateById,
} from "@/lib/domain/templates";

// ── STEP 1: BUSINESS TYPES ──
const BUSINESS_TYPES = [
  {
    id: "produk",
    title: "Produk",
    description: "Untuk jualan produk fisik atau digital.",
    icon: Package,
  },
  {
    id: "jasa",
    title: "Jasa",
    description: "Untuk promosi layanan profesional.",
    icon: Sparkles,
  },
  {
    id: "event",
    title: "Event",
    description: "Untuk seminar, workshop, konser, atau acara komunitas.",
    icon: Calendar,
  },
  {
    id: "kelas",
    title: "Kelas",
    description: "Untuk webinar, bootcamp, mentoring, atau kelas online.",
    icon: GraduationCap,
  },
  {
    id: "campaign",
    title: "Campaign",
    description: "Untuk promo khusus, launching, donasi, atau gerakan tertentu.",
    icon: Megaphone,
  },
];

// ── STEP 2: GOALS ──
const GOALS = [
  {
    id: "leads",
    title: "Leads",
    description: "Kumpulkan data calon pelanggan lewat form atau WhatsApp.",
    icon: MessageSquare,
  },
  {
    id: "sales",
    title: "Sales",
    description: "Dorong penjualan produk dengan CTA beli yang jelas.",
    icon: ShoppingCart,
  },
  {
    id: "booking",
    title: "Booking",
    description: "Terima reservasi jadwal, konsultasi, atau booking layanan.",
    icon: CalendarCheck,
  },
  {
    id: "ticketing",
    title: "Ticketing",
    description: "Buka pendaftaran event dan pembelian tiket.",
    icon: Ticket,
  },
];

function WizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status: authStatus } = useSession();

  const wizard = useWizardStore();

  // Local states
  const [selectedType, setSelectedType] = useState<BusinessTypeChoice | null>(wizard.businessType);
  const [selectedGoal, setSelectedGoal] = useState<GoalChoice | null>(wizard.goal);
  const [currentStep, setCurrentStep] = useState<number>(wizard.step || 0);

  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [creatingTemplateId, setCreatingTemplateId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingTemplateToUse, setPendingTemplateToUse] = useState<Template | null>(null);

  // Sync with searchParams on mount if provided
  useEffect(() => {
    const typeParam = searchParams.get("type");
    const goalParam = searchParams.get("goal");
    const templateParam = searchParams.get("template");

    if (templateParam) {
      const matched = getTemplateById(templateParam);
      if (matched) {
        if (matched.targetTypes[0]) setSelectedType(matched.targetTypes[0]);
        if (matched.targetGoals[0]) setSelectedGoal(matched.targetGoals[0]);
        setCurrentStep(2);
        return;
      }
    }

    if (typeParam && goalParam) {
      setSelectedType(typeParam);
      setSelectedGoal(goalParam);
      wizard.setBusinessType(typeParam);
      wizard.setGoal(goalParam);
      setCurrentStep(2);
    }
  }, [searchParams]);

  // Check if there was a pending template after login
  useEffect(() => {
    if (authStatus === "authenticated" && typeof window !== "undefined") {
      const savedPending = localStorage.getItem("instanpage-pending-template");
      if (savedPending) {
        try {
          const parsed = JSON.parse(savedPending) as Template;
          localStorage.removeItem("instanpage-pending-template");
          handleUseTemplate(parsed);
        } catch (e) {
          localStorage.removeItem("instanpage-pending-template");
        }
      }
    }
  }, [authStatus]);

  // Handler step navigation
  const handleSelectType = (typeId: string) => {
    setSelectedType(typeId);
    wizard.setBusinessType(typeId);
  };

  const handleSelectGoal = (goalId: string) => {
    setSelectedGoal(goalId);
    wizard.setGoal(goalId);
  };

  const handleNextToStep2 = () => {
    if (!selectedType) return;
    setCurrentStep(1);
    wizard.setStep(1);
  };

  const handleNextToRecommendations = () => {
    if (!selectedGoal) return;
    setCurrentStep(2);
    wizard.setStep(2);
  };

  const handleBackToStep1 = () => {
    setCurrentStep(0);
    wizard.setStep(0);
  };

  const handleBackToStep2 = () => {
    setCurrentStep(1);
    wizard.setStep(1);
  };

  const handleResetAnswers = () => {
    setCurrentStep(0);
    wizard.setStep(0);
  };

  // Compute recommended templates
  const { templates: recommendedTemplates, bestMatchId } = getRecommendedTemplates(
    selectedType,
    selectedGoal
  );

  // Labels for display
  const currentTypeObj = BUSINESS_TYPES.find((t) => t.id === selectedType);
  const currentGoalObj = GOALS.find((g) => g.id === selectedGoal);

  // Handle template creation
  async function handleUseTemplate(template: Template) {
    if (authStatus !== "authenticated") {
      // Prompt auth modal or redirect to register with saved template
      if (typeof window !== "undefined") {
        localStorage.setItem("instanpage-pending-template", JSON.stringify(template));
      }
      setPendingTemplateToUse(template);
      setShowAuthModal(true);
      return;
    }

    setSubmitting(true);
    setCreatingTemplateId(template.id);
    setError(null);

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: template.name,
          businessTypeId: template.businessTypeId || "klinik-gigi",
          layoutId: template.layoutId || "classic",
          themeId: template.themeId || "emerald",
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || json.error?.code || "Gagal membuat situs");
      }

      wizard.reset();
      router.push(`/editor/${json.data.id}`);
    } catch (e: any) {
      setError(e.message || "Gagal membuat landing page. Silakan coba lagi.");
      setSubmitting(false);
      setCreatingTemplateId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#071A17] flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* ── TOP HEADER / PROGRESS BAR ── */}
      <header className="w-full max-w-5xl mx-auto px-6 pt-8 pb-4">
        {/* Step indicator dots */}
        <div className="flex items-center gap-2.5 mb-6">
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentStep >= 0 ? "bg-[#169C6A] scale-110" : "bg-slate-300"
            }`}
          />
          <div
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              currentStep >= 1 ? "bg-[#169C6A]" : "bg-slate-200"
            }`}
          />
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentStep >= 1 ? "bg-[#169C6A] scale-110" : "bg-slate-300"
            }`}
          />
        </div>

        {/* Step Eyebrow */}
        <div className="flex items-center gap-2 text-xs font-black tracking-widest text-[#169C6A] uppercase">
          <span className="w-2 h-2 rounded-full bg-[#169C6A] animate-pulse" />
          {currentStep === 0 && "LANGKAH 1 DARI 2"}
          {currentStep === 1 && "LANGKAH 2 DARI 2"}
          {currentStep === 2 && "REKOMENDASI UNTUKMU"}
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="w-full max-w-5xl mx-auto px-6 py-4 flex-1">
        {/* ========================================================= */}
        {/* STEP 1: PILIH JENIS BISNIS / HALAMAN */}
        {/* ========================================================= */}
        {currentStep === 0 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Mau bikin landing page buat apa nih?
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Pilih jenis halaman promosi yang ingin kamu buat.
              </p>
            </div>

            {/* Grid of Business Types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {BUSINESS_TYPES.map((item) => {
                const isSelected = selectedType === item.id;
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectType(item.id)}
                    className={`group relative text-left p-6 rounded-3xl bg-white border-2 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-lg flex flex-col justify-between min-h-[160px] ${
                      isSelected
                        ? "border-[#169C6A] ring-4 ring-emerald-500/10 shadow-md scale-[1.02]"
                        : "border-[#DDE8E1] hover:border-emerald-300"
                    }`}
                  >
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          isSelected
                            ? "bg-[#D1FAE5] text-[#169C6A]"
                            : "bg-[#F4FAF7] text-[#169C6A] group-hover:bg-[#D1FAE5]"
                        }`}
                      >
                        <IconComponent className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#071A17] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#66736F] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 1 Actions */}
            <div className="pt-8 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DDE8E1] bg-white text-sm font-bold text-[#071A17] hover:bg-slate-50 transition shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Beranda</span>
              </Link>

              <button
                type="button"
                disabled={!selectedType}
                onClick={handleNextToStep2}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#071A17] text-white text-sm font-bold shadow-lg hover:bg-black transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Lanjut</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 2: PILIH HASIL / TUJUAN */}
        {/* ========================================================= */}
        {currentStep === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Mau hasilnya kayak gimana sih?
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Tentukan tujuan paling penting dari halamanmu.
              </p>
            </div>

            {/* Grid of Goals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {GOALS.map((item) => {
                const isSelected = selectedGoal === item.id;
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectGoal(item.id)}
                    className={`group relative text-left p-6 rounded-3xl bg-white border-2 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-lg flex flex-col justify-between min-h-[160px] ${
                      isSelected
                        ? "border-[#169C6A] ring-4 ring-emerald-500/10 shadow-md scale-[1.02]"
                        : "border-[#DDE8E1] hover:border-emerald-300"
                    }`}
                  >
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          isSelected
                            ? "bg-[#D1FAE5] text-[#169C6A]"
                            : "bg-[#F4FAF7] text-[#169C6A] group-hover:bg-[#D1FAE5]"
                        }`}
                      >
                        <IconComponent className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#071A17] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#66736F] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2 Actions */}
            <div className="pt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBackToStep1}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DDE8E1] bg-white text-sm font-bold text-[#071A17] hover:bg-slate-50 transition shadow-xs cursor-pointer"
              >
                <span>Kembali</span>
              </button>

              <button
                type="button"
                disabled={!selectedGoal}
                onClick={handleNextToRecommendations}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#071A17] text-white text-sm font-bold shadow-lg hover:bg-black transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Lihat Rekomendasi →</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 3: REKOMENDASI TEMPLATE */}
        {/* ========================================================= */}
        {currentStep === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8 pb-12">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Kami rekomendasikan template yang cocok.
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Berdasarkan kebutuhanmu, ini template yang paling pas untuk mulai promosi.
              </p>
            </div>

            {/* Selected Answers Badges Filter Row */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#DDE8E1] bg-white text-xs font-bold text-[#071A17] shadow-xs">
                <span className="text-[#66736F] font-semibold">JENIS</span>
                <span className="text-[#071A17]">{currentTypeObj?.title || selectedType || "Semua"}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#DDE8E1] bg-white text-xs font-bold text-[#071A17] shadow-xs">
                <span className="text-[#66736F] font-semibold">TUJUAN</span>
                <span className="text-[#071A17]">{currentGoalObj?.title || selectedGoal || "Semua"}</span>
              </div>

              <button
                type="button"
                onClick={handleResetAnswers}
                className="text-xs font-bold text-[#169C6A] hover:text-emerald-700 hover:underline ml-2 cursor-pointer"
              >
                Ubah jawaban
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center justify-between">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Recommended Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {recommendedTemplates.map((template, idx) => {
                const isBestMatch = template.id === bestMatchId || idx === 0;
                const isCurrentCreating = submitting && creatingTemplateId === template.id;

                return (
                  <div
                    key={template.id}
                    className={`group relative flex flex-col justify-between rounded-3xl bg-white border-2 overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl ${
                      isBestMatch
                        ? "border-[#169C6A] ring-4 ring-emerald-500/10"
                        : "border-[#DDE8E1] hover:border-emerald-300"
                    }`}
                  >
                    {/* Thumbnail Image */}
                    <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100 border-b border-[#DDE8E1]">
                      <img
                        src={template.previewImage}
                        alt={template.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                        }}
                      />

                      {/* Best Match Badge */}
                      {isBestMatch && (
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-3 py-1 text-[11px] font-extrabold rounded-full bg-[#169C6A] text-white shadow-md">
                            Paling cocok
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Template Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="text-[11px] font-extrabold tracking-widest text-[#169C6A] uppercase block">
                          {template.category}
                        </span>
                        <h3 className="text-lg font-black text-[#071A17] tracking-tight">
                          {template.name}
                        </h3>
                        <p className="text-xs text-[#66736F] leading-relaxed line-clamp-3">
                          {template.description}
                        </p>

                        {/* Feature Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {template.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#F4FAF7] text-[#071A17] border border-[#DDE8E1]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-4 border-t border-[#DDE8E1] flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setPreviewTemplate(template)}
                          className="flex-1 py-2.5 px-4 rounded-full border border-[#DDE8E1] bg-white hover:bg-slate-50 text-[#071A17] text-xs font-bold transition shadow-xs cursor-pointer text-center"
                        >
                          Preview
                        </button>
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => handleUseTemplate(template)}
                          className="flex-1 py-2.5 px-4 rounded-full bg-[#071A17] hover:bg-black text-white text-xs font-bold transition shadow-md cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          {isCurrentCreating ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Menyiapkan...</span>
                            </>
                          ) : (
                            <span>Pakai Template Ini</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ── LIGHTBOX PREVIEW MODAL ── */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white text-[#071A17] border border-slate-200 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#DDE8E1] flex items-center justify-between shrink-0 bg-[#FFFDF7]">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-[#169C6A] uppercase block">
                  {previewTemplate.category}
                </span>
                <h3 className="text-lg font-black text-[#071A17]">{previewTemplate.name}</h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="p-2 rounded-full border border-[#DDE8E1] bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#DDE8E1] bg-slate-900 shadow-inner">
                <img
                  src={previewTemplate.previewImage}
                  alt={previewTemplate.name}
                  className="w-full h-auto object-contain max-h-[55vh] mx-auto"
                />
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#66736F] mb-1">
                  Tentang Template Ini
                </h4>
                <p className="text-sm text-[#071A17] leading-relaxed">
                  {previewTemplate.description}
                </p>
              </div>

              {previewTemplate.features && previewTemplate.features.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#66736F] mb-2">
                    Fitur & Keunggulan Siap Pakai
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {previewTemplate.features.map((feat) => (
                      <div
                        key={feat}
                        className="p-3 rounded-2xl border border-[#DDE8E1] bg-[#F4FAF7] text-xs font-bold text-[#071A17] flex items-center gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#169C6A] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-[#DDE8E1] bg-[#FFFDF7] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="px-5 py-2.5 rounded-full border border-[#DDE8E1] bg-white text-xs font-bold text-[#071A17] hover:bg-slate-50 transition cursor-pointer"
              >
                Tutup Preview
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  const tpl = previewTemplate;
                  setPreviewTemplate(null);
                  handleUseTemplate(tpl);
                }}
                className="px-6 py-2.5 rounded-full bg-[#071A17] hover:bg-black text-white text-xs font-bold shadow-md transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menyiapkan...</span>
                  </>
                ) : (
                  <span>Pakai Template Ini</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── AUTH PROMPT MODAL (FOR GUEST USERS) ── */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white text-[#071A17] border border-slate-200 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#D1FAE5] text-[#169C6A] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-[#071A17]">Mulai Buat Landing Page</h3>
              <p className="text-xs text-[#66736F]">
                Daftar atau masuk ke akun Instan[page] untuk mengedit template{" "}
                <span className="font-bold text-[#071A17]">
                  {pendingTemplateToUse?.name || "terpilih"}
                </span>
                .
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <Link
                href="/register?callbackUrl=/wizard"
                className="w-full py-3 rounded-full bg-[#169C6A] hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                <span>Daftar Akun Baru (Gratis)</span>
              </Link>
              <Link
                href="/login?callbackUrl=/wizard"
                className="w-full py-3 rounded-full border border-[#DDE8E1] bg-white hover:bg-slate-50 text-[#071A17] font-bold text-sm shadow-xs transition flex items-center justify-center gap-2"
              >
                <span>Sudah Punya Akun? Masuk</span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setShowAuthModal(false)}
              className="text-xs font-semibold text-[#66736F] hover:text-[#071A17] transition pt-2"
            >
              Nanti saja
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WizardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF7] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#169C6A] animate-spin" />
        </div>
      }
    >
      <WizardContent />
    </Suspense>
  );
}