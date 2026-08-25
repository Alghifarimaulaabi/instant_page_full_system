"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Sparkles,
  Eye,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Loader2,
  CheckCircle2,
  Lock,
  Layers,
  Palette,
  Briefcase,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Shield,
  Heart,
  AlertCircle,
} from "lucide-react";
import {
  BUSINESS_TYPE_OPTIONS,
  COLOR_PRESETS,
  LAYOUT_OPTIONS,
  TemplateVersionOption,
} from "@/app/(shell)/dashboard/_components/CreateSiteWizardModal";

function WizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status: authStatus } = useSession();

  // Wizard Steps (1 | 2 | 3)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Step 1: Business Type & Version
  const [businessType, setBusinessType] = useState<string>("klinik-hewan");
  const [selectedVersionId, setSelectedVersionId] = useState<string>("v1");
  const [siteTitle, setSiteTitle] = useState<string>("");

  // Step 2: Layout
  const [selectedLayoutAlignment, setSelectedLayoutAlignment] = useState<"left" | "center" | "right">("left");

  // Step 3: Color Palette
  const [selectedPresetId, setSelectedPresetId] = useState<string>("warm-terracotta");
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [customPrimary, setCustomPrimary] = useState<string>("#CD8560");
  const [customSecondary, setCustomSecondary] = useState<string>("#2C1A0E");
  const [customBg, setCustomBg] = useState<string>("#FAF8F5");

  // Lightbox Preview Modal
  const [previewVersion, setPreviewVersion] = useState<TemplateVersionOption | null>(null);

  // Submission & Auth states
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingDraft, setPendingDraft] = useState<any>(null);

  // Sync with searchParams on mount if provided
  useEffect(() => {
    const typeParam = searchParams.get("type") || searchParams.get("niche");
    const templateParam = searchParams.get("template");
    const layoutParam = searchParams.get("layout");

    if (typeParam && ["klinik-hewan", "klinik-gigi"].includes(typeParam)) {
      setBusinessType(typeParam);
    }
    if (templateParam === "vetcare") {
      setBusinessType("klinik-hewan");
      setSelectedVersionId("v2");
    } else if (templateParam === "anabul") {
      setBusinessType("klinik-hewan");
      setSelectedVersionId("v3");
    } else if (templateParam === "petcare") {
      setBusinessType("klinik-hewan");
      setSelectedVersionId("v1");
    } else if (templateParam === "classic" || templateParam === "klinik-gigi") {
      setBusinessType("klinik-gigi");
      setSelectedVersionId("v1");
    }
  }, [searchParams]);

  // Check if there was a pending draft after guest login
  useEffect(() => {
    if (authStatus === "authenticated" && typeof window !== "undefined") {
      const savedPending = localStorage.getItem("instanpage-pending-wizard-draft");
      if (savedPending) {
        try {
          const parsed = JSON.parse(savedPending);
          localStorage.removeItem("instanpage-pending-wizard-draft");
          handleCreateSiteDirect(parsed);
        } catch (e) {
          localStorage.removeItem("instanpage-pending-wizard-draft");
        }
      }
    }
  }, [authStatus]);

  // Active configurations
  const currentBusinessObj =
    BUSINESS_TYPE_OPTIONS.find((b) => b.id === businessType) || BUSINESS_TYPE_OPTIONS[0];

  const currentVersionObj =
    currentBusinessObj.versions.find((v) => v.versionId === selectedVersionId) ||
    currentBusinessObj.versions[0] ||
    BUSINESS_TYPE_OPTIONS[0].versions[0];

  const activePreset = COLOR_PRESETS.find((p) => p.id === selectedPresetId) || COLOR_PRESETS[0];
  const effectivePrimary = isCustomColor ? customPrimary : activePreset.primary;
  const effectiveSecondary = isCustomColor ? customSecondary : activePreset.secondary;
  const effectiveBg = isCustomColor ? customBg : activePreset.background;

  const handleSelectBusinessType = (bizId: string) => {
    setBusinessType(bizId);
    setSelectedVersionId("v1");
    if (!siteTitle || siteTitle.startsWith("Klinik")) {
      if (bizId === "klinik-hewan") setSiteTitle("Klinik Hewan Sahabat");
      else if (bizId === "klinik-gigi") setSiteTitle("Klinik Gigi Sehat");
    }
  };

  async function handleCreateSiteDirect(payload: any) {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Gagal membuat situs");
      }

      router.push(`/editor/${json.data.id}`);
    } catch (e: any) {
      setError(e.message || "Gagal membuat landing page. Silakan coba lagi.");
      setSubmitting(false);
    }
  }

  // Handle final completion
  async function handleFinishWizard() {
    const titleToUse =
      siteTitle.trim() ||
      (businessType === "klinik-hewan" ? "Klinik Hewan Sahabat" : "Klinik Gigi Sehat");

    const layoutIdToUse = currentVersionObj.layoutId || "petcare";

    const payload = {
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
    };

    if (authStatus !== "authenticated") {
      if (typeof window !== "undefined") {
        localStorage.setItem("instanpage-pending-wizard-draft", JSON.stringify(payload));
      }
      setPendingDraft(payload);
      setShowAuthModal(true);
      return;
    }

    await handleCreateSiteDirect(payload);
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#071A17] flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* ── TOP HEADER / PROGRESS BAR ── */}
      <header className="w-full max-w-5xl mx-auto px-6 pt-8 pb-4">
        {/* Step indicator progress bar */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`flex-1 h-2 rounded-full transition-all duration-300 ${
              currentStep >= 1 ? "bg-emerald-600" : "bg-slate-200"
            }`}
          />
          <div
            className={`flex-1 h-2 rounded-full transition-all duration-300 ${
              currentStep >= 2 ? "bg-emerald-600" : "bg-slate-200"
            }`}
          />
          <div
            className={`flex-1 h-2 rounded-full transition-all duration-300 ${
              currentStep >= 3 ? "bg-emerald-600" : "bg-slate-200"
            }`}
          />
        </div>

        {/* Step Eyebrow & Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black tracking-widest text-emerald-600 uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            {currentStep === 1 && "LANGKAH 1 DARI 3: JENIS BISNIS & TEMPLATE"}
            {currentStep === 2 && "LANGKAH 2 DARI 3: PILIHAN LAYOUT"}
            {currentStep === 3 && "LANGKAH 3 DARI 3: SKEMA WARNA & GAYA"}
          </div>

          <Link
            href="/dashboard"
            className="text-xs font-bold text-slate-600 hover:text-black transition"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="w-full max-w-5xl mx-auto px-6 py-4 flex-1">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center justify-between">
            <span>{error}</span>
            <button type="button" onClick={() => setError(null)} className="text-rose-500 hover:text-rose-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 1: PILIHAN JENIS BISNIS & VERSI TEMPLATE             */}
        {/* ========================================================= */}
        {currentStep === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Pilih template bisnis yang ingin kamu buat
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Pilih kategori dan tentukan versi desain yang paling pas untuk bisnismu.
              </p>
            </div>

            {/* Title Input Card */}
            <div className="p-6 rounded-3xl bg-white border-2 border-[#DDE8E1] shadow-xs space-y-2">
              <label className="block text-xs font-black uppercase tracking-wider text-[#071A17]">
                Judul / Nama Landing Page
              </label>
              <input
                type="text"
                value={siteTitle}
                onChange={(e) => setSiteTitle(e.target.value)}
                placeholder={
                  businessType === "klinik-hewan"
                    ? "Contoh: Klinik Hewan Pet Care Sahabat"
                    : "Contoh: Klinik Gigi Senyum Sehat"
                }
                className="w-full px-4 py-3 border border-[#DDE8E1] rounded-2xl text-sm font-semibold outline-hidden focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition"
              />
            </div>

            {/* Business Category Cards */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#66736F] flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-600" />
                Pilih Kategori Bisnis
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BUSINESS_TYPE_OPTIONS.map((biz) => {
                  const isSelected = businessType === biz.id;
                  return (
                    <button
                      key={biz.id}
                      type="button"
                      disabled={!biz.available}
                      onClick={() => handleSelectBusinessType(biz.id)}
                      className={`group text-left p-5 rounded-3xl border-2 transition-all flex items-start justify-between gap-3 ${
                        !biz.available
                          ? "border-[#DDE8E1] bg-slate-50 opacity-40 cursor-not-allowed"
                          : isSelected
                          ? "border-emerald-600 bg-emerald-500/5 ring-4 ring-emerald-500/10 shadow-md scale-[1.01] cursor-pointer"
                          : "border-[#DDE8E1] bg-white hover:border-emerald-400 hover:shadow-xs cursor-pointer"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{biz.icon}</span>
                          <h4 className="text-base font-black text-[#071A17]">{biz.name}</h4>
                        </div>
                        <p className="text-xs text-[#66736F] leading-relaxed">
                          {biz.description}
                        </p>
                      </div>

                      <span
                        className={`text-[10px] font-black px-3 py-1 rounded-full shrink-0 ${
                          biz.available
                            ? isSelected
                              ? "bg-emerald-600 text-white"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {biz.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-selector Template Versions */}
            {currentBusinessObj.versions.length > 0 && (
              <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#66736F] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    Pilihan Versi Desain Template ({currentBusinessObj.versions.length} Versi Tersedia)
                  </h3>
                  <span className="text-xs font-bold text-emerald-600">
                    Klik preview untuk melihat mockup
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {currentBusinessObj.versions.map((ver) => {
                    const isSelectedVersion = selectedVersionId === ver.versionId;
                    return (
                      <div
                        key={ver.versionId}
                        onClick={() => setSelectedVersionId(ver.versionId)}
                        className={`group relative flex flex-col justify-between rounded-3xl bg-white border-2 overflow-hidden transition-all duration-300 cursor-pointer shadow-xs ${
                          isSelectedVersion
                            ? "border-emerald-600 ring-4 ring-emerald-500/15 shadow-xl scale-[1.02]"
                            : "border-[#DDE8E1] hover:border-emerald-300 hover:shadow-md"
                        }`}
                      >
                        {/* Thumbnail Image */}
                        <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-900 border-b border-[#DDE8E1]">
                          <img
                            src={ver.previewImage}
                            alt={ver.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg";
                            }}
                          />

                          {/* Version Badge */}
                          <div className="absolute top-3 left-3 z-10">
                            <span className="px-3 py-1 text-[11px] font-black rounded-full bg-black/75 text-white backdrop-blur-md border border-white/20">
                              {ver.badge}
                            </span>
                          </div>

                          {/* Active Checkmark */}
                          {isSelectedVersion && (
                            <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                              <Check className="w-4 h-4 stroke-[3]" />
                            </div>
                          )}

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewVersion(ver);
                              }}
                              className="px-4 py-2 rounded-full bg-white text-slate-900 font-bold text-xs shadow-xl flex items-center gap-1.5 cursor-pointer hover:bg-slate-100 transition"
                            >
                              <Eye className="w-4 h-4" />
                              <span>Lihat Preview</span>
                            </button>
                          </div>
                        </div>

                        {/* Card Details */}
                        <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <h4 className="text-sm font-black text-[#071A17]">{ver.name}</h4>
                            <p className="text-xs text-[#66736F] leading-relaxed line-clamp-3">
                              {ver.description}
                            </p>

                            <div className="flex flex-wrap gap-1 pt-2">
                              {ver.tags.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F4FAF7] text-[#071A17] border border-[#DDE8E1]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#DDE8E1] flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewVersion(ver);
                              }}
                              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Preview Lengkap
                            </button>
                            <span
                              className={`text-xs font-bold ${
                                isSelectedVersion ? "text-emerald-600" : "text-[#66736F]"
                              }`}
                            >
                              {isSelectedVersion ? "✓ Terpilih" : "Pilih"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 1 Footer Action */}
            <div className="pt-8 flex items-center justify-between">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DDE8E1] bg-white text-sm font-bold text-[#071A17] hover:bg-slate-50 transition shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#071A17] hover:bg-black text-white text-sm font-bold shadow-lg transition cursor-pointer active:scale-95"
              >
                <span>Lanjut ke Pilihan Layout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 2: PILIHAN LAYOUT                                    */}
        {/* ========================================================= */}
        {currentStep === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Pilih susunan tata letak (Layout Alignment)
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Tentukan penempatan teks headline dan visual utama halamanmu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LAYOUT_OPTIONS.map((layout) => {
                const isSelectedLayout = selectedLayoutAlignment === layout.id;
                return (
                  <button
                    key={layout.id}
                    type="button"
                    onClick={() => setSelectedLayoutAlignment(layout.id)}
                    className={`group text-left p-6 rounded-3xl border-2 transition-all flex flex-col justify-between cursor-pointer space-y-5 shadow-xs ${
                      isSelectedLayout
                        ? "border-emerald-600 bg-emerald-500/5 ring-4 ring-emerald-500/15 shadow-xl scale-[1.02]"
                        : "border-[#DDE8E1] bg-white hover:border-emerald-300 hover:shadow-md"
                    }`}
                  >
                    {/* Wireframe Box */}
                    <div className="w-full aspect-16/10 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between shadow-inner">
                      <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                        <div className="w-10 h-2.5 rounded bg-emerald-400" />
                        <div className="flex gap-1.5">
                          <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                          <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                          <div className="w-3 h-1.5 rounded-full bg-slate-600" />
                        </div>
                      </div>

                      {layout.id === "left" && (
                        <div className="grid grid-cols-2 gap-2.5 items-center flex-1 py-1">
                          <div className="space-y-2">
                            <div className="w-14 h-2 rounded bg-emerald-400" />
                            <div className="w-full h-3 rounded bg-white" />
                            <div className="w-3/4 h-2 rounded bg-slate-400" />
                            <div className="w-12 h-3.5 rounded-md bg-emerald-500" />
                          </div>
                          <div className="w-full h-14 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[10px] text-emerald-300 font-bold">
                            Visual Image
                          </div>
                        </div>
                      )}

                      {layout.id === "center" && (
                        <div className="flex flex-col items-center justify-center flex-1 py-1 text-center space-y-2">
                          <div className="w-14 h-2 rounded bg-emerald-400 mx-auto" />
                          <div className="w-4/5 h-3 rounded bg-white mx-auto" />
                          <div className="w-3/5 h-2 rounded bg-slate-400 mx-auto" />
                          <div className="w-14 h-3.5 rounded-md bg-emerald-500 mx-auto" />
                        </div>
                      )}

                      {layout.id === "right" && (
                        <div className="grid grid-cols-2 gap-2.5 items-center flex-1 py-1">
                          <div className="w-full h-14 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[10px] text-emerald-300 font-bold">
                            Visual Image
                          </div>
                          <div className="space-y-2">
                            <div className="w-14 h-2 rounded bg-emerald-400" />
                            <div className="w-full h-3 rounded bg-white" />
                            <div className="w-3/4 h-2 rounded bg-slate-400" />
                            <div className="w-12 h-3.5 rounded-md bg-emerald-500" />
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-1.5 pt-1.5 border-t border-slate-800">
                        <div className="h-2 rounded bg-slate-800" />
                        <div className="h-2 rounded bg-slate-800" />
                        <div className="h-2 rounded bg-slate-800" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {layout.icon}
                          <h4 className="text-base font-black text-[#071A17]">{layout.name}</h4>
                        </div>
                        {isSelectedLayout && (
                          <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <span className="inline-block text-[10px] font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {layout.badge}
                      </span>
                      <p className="text-xs text-[#66736F] leading-relaxed">
                        {layout.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2 Footer Actions */}
            <div className="pt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DDE8E1] bg-white text-sm font-bold text-[#071A17] hover:bg-slate-50 transition shadow-xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#071A17] hover:bg-black text-white text-sm font-bold shadow-lg transition cursor-pointer active:scale-95"
              >
                <span>Lanjut ke Pilihan Warna</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 3: PEMILIHAN WARNA & LIVE PREVIEW                    */}
        {/* ========================================================= */}
        {currentStep === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8 pb-12">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
                Pilih palet warna & gaya identitasmu
              </h1>
              <p className="text-base sm:text-lg text-[#66736F] mt-2 font-medium">
                Sesuaikan warna Primary, Secondary, dan Background yang selaras dengan brand kamu.
              </p>
            </div>

            {/* Curated Presets Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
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
                    className={`text-left p-4 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 bg-white shadow-xs ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-500/5 ring-4 ring-emerald-500/15 shadow-md scale-[1.02]"
                        : "border-[#DDE8E1] hover:border-emerald-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-[#071A17]">{preset.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-full border border-black/15 shadow-xs"
                        style={{ backgroundColor: preset.primary }}
                        title={`Primary: ${preset.primary}`}
                      />
                      <div
                        className="w-7 h-7 rounded-full border border-black/15 shadow-xs"
                        style={{ backgroundColor: preset.secondary }}
                        title={`Secondary: ${preset.secondary}`}
                      />
                      <div
                        className="w-7 h-7 rounded-full border border-black/15 shadow-xs"
                        style={{ backgroundColor: preset.background }}
                        title={`Background: ${preset.background}`}
                      />
                    </div>

                    <span className="text-[11px] text-[#66736F] font-semibold">{preset.badge}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Color Toggle & Pickers */}
            <div className="p-6 rounded-3xl border-2 border-[#DDE8E1] bg-white space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    id="customColorToggleWizard"
                    checked={isCustomColor}
                    onChange={(e) => setIsCustomColor(e.target.checked)}
                    className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <label
                    htmlFor="customColorToggleWizard"
                    className="text-sm font-black text-[#071A17] cursor-pointer"
                  >
                    Kustom Warna Sendiri (Color Picker HEX)
                  </label>
                </div>
                {isCustomColor && (
                  <span className="text-xs font-black text-emerald-600 uppercase">
                    Mode Kustom Aktif
                  </span>
                )}
              </div>

              {isCustomColor && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 animate-in fade-in">
                  <div className="p-4 rounded-2xl border border-[#DDE8E1] bg-[#F4FAF7] space-y-2">
                    <label className="text-xs font-bold text-[#071A17] block">Warna Utama (Primary)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customPrimary}
                        onChange={(e) => setCustomPrimary(e.target.value)}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={customPrimary}
                        onChange={(e) => setCustomPrimary(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-mono font-bold rounded-xl border border-[#DDE8E1] uppercase bg-white"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#DDE8E1] bg-[#F4FAF7] space-y-2">
                    <label className="text-xs font-bold text-[#071A17] block">Warna Pendukung (Secondary)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customSecondary}
                        onChange={(e) => setCustomSecondary(e.target.value)}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={customSecondary}
                        onChange={(e) => setCustomSecondary(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-mono font-bold rounded-xl border border-[#DDE8E1] uppercase bg-white"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#DDE8E1] bg-[#F4FAF7] space-y-2">
                    <label className="text-xs font-bold text-[#071A17] block">Latar Belakang (BG)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customBg}
                        onChange={(e) => setCustomBg(e.target.value)}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={customBg}
                        onChange={(e) => setCustomBg(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-mono font-bold rounded-xl border border-[#DDE8E1] uppercase bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ── REAL-TIME INTERACTIVE MINI PREVIEW ── */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#66736F] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  Live Preview Halaman Sesuai Pilihan Wizard
                </span>
                <span className="text-xs text-[#66736F]">
                  Layout: <strong className="capitalize">{selectedLayoutAlignment}</strong> · Versi:{" "}
                  <strong>{currentVersionObj.name}</strong>
                </span>
              </div>

              <div
                className="p-6 rounded-3xl border-2 border-[#DDE8E1] shadow-md transition-colors duration-300 overflow-hidden"
                style={{ backgroundColor: effectiveBg }}
              >
                {/* Mini Navbar */}
                <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{currentBusinessObj.icon}</span>
                    <span className="text-sm font-black" style={{ color: effectivePrimary }}>
                      {siteTitle.trim() || currentBusinessObj.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-600 hidden sm:inline">Layanan</span>
                    <span className="text-xs font-bold text-slate-600 hidden sm:inline">Dokter</span>
                    <button
                      type="button"
                      className="px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-xs"
                      style={{ backgroundColor: effectivePrimary }}
                    >
                      Booking WA
                    </button>
                  </div>
                </div>

                {/* Mini Hero */}
                <div
                  className={`grid gap-6 items-center py-4 ${
                    selectedLayoutAlignment === "center"
                      ? "grid-cols-1 text-center"
                      : "grid-cols-1 sm:grid-cols-2"
                  }`}
                >
                  <div
                    className={`space-y-3 ${
                      selectedLayoutAlignment === "right" ? "sm:order-2" : "sm:order-1"
                    }`}
                  >
                    <span
                      className="inline-block text-xs font-extrabold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${effectiveSecondary}20`,
                        color: effectiveSecondary,
                        border: `1px solid ${effectiveSecondary}40`,
                      }}
                    >
                      ★ Rekomendasi Terpercaya 2026
                    </span>

                    <h3 className="text-xl sm:text-2xl font-black leading-tight text-slate-900">
                      Solusi Perawatan Terbaik untuk{" "}
                      <span style={{ color: effectivePrimary }}>
                        {businessType === "klinik-hewan" ? "Anabul Tercinta" : "Senyum Sehat Anda"}
                      </span>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Layanan dokter berpengalaman dengan fasilitas medis modern dan reservasi online instan.
                    </p>

                    <div
                      className={`flex items-center gap-3 pt-2 ${
                        selectedLayoutAlignment === "center" ? "justify-center" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md"
                        style={{ backgroundColor: effectivePrimary }}
                      >
                        Konsultasi Sekarang
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2.5 rounded-xl text-xs font-bold border border-black/15 bg-white text-slate-800 shadow-xs"
                      >
                        Lihat Paket
                      </button>
                    </div>
                  </div>

                  <div
                    className={`relative rounded-2xl overflow-hidden shadow-lg border border-black/10 aspect-16/10 ${
                      selectedLayoutAlignment === "right" ? "sm:order-1" : "sm:order-2"
                    } ${selectedLayoutAlignment === "center" ? "max-w-md mx-auto" : ""}`}
                  >
                    <img
                      src={currentVersionObj.previewImage}
                      alt="Preview"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 Footer Actions */}
            <div className="pt-8 flex items-center justify-between">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#DDE8E1] bg-white text-sm font-bold text-[#071A17] hover:bg-slate-50 transition shadow-xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleFinishWizard}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-xl transition cursor-pointer disabled:opacity-50 active:scale-95"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Menyiapkan Landing Page...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Buat & Buka Editor Situs →</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ── FULLSCREEN LIGHTBOX PREVIEW MODAL ── */}
      {previewVersion && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
          <div className="bg-white text-[#071A17] border border-slate-200 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-[#DDE8E1] flex items-center justify-between shrink-0 bg-[#FFFDF7]">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-600 uppercase block">
                  {previewVersion.badge}
                </span>
                <h3 className="text-lg font-black text-[#071A17]">{previewVersion.name}</h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewVersion(null)}
                className="p-2 rounded-xl border border-[#DDE8E1] bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#DDE8E1] bg-slate-950 shadow-inner">
                <img
                  src={previewVersion.previewImage}
                  alt={previewVersion.name}
                  className="w-full h-auto object-contain max-h-[55vh] mx-auto"
                />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#66736F]">
                  Deskripsi Template
                </h4>
                <p className="text-xs text-[#071A17] leading-relaxed">
                  {previewVersion.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#66736F]">
                  Fitur & Komponen Siap Pakai
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {previewVersion.features.map((feat) => (
                    <div
                      key={feat}
                      className="p-2.5 rounded-xl border border-[#DDE8E1] bg-[#F4FAF7] text-xs font-semibold text-[#071A17] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#DDE8E1] bg-[#FFFDF7] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewVersion(null)}
                className="px-5 py-2.5 rounded-xl border border-[#DDE8E1] bg-white text-xs font-bold text-[#071A17] hover:bg-slate-50 transition cursor-pointer"
              >
                Tutup Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedVersionId(previewVersion.versionId);
                  setPreviewVersion(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Pilih Template Ini</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── AUTH PROMPT MODAL (FOR GUEST USERS) ── */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white text-[#071A17] border border-slate-200 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-[#071A17]">Mulai Buat Landing Page</h3>
              <p className="text-xs text-[#66736F]">
                Daftar atau masuk ke akun InstanPage untuk mengedit template{" "}
                <span className="font-bold text-[#071A17]">
                  {pendingDraft?.title || currentVersionObj.name}
                </span>
                .
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <Link
                href="/register?callbackUrl=/wizard"
                className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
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
              className="text-xs font-semibold text-[#66736F] hover:text-[#071A17] transition pt-2 cursor-pointer"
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
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
        </div>
      }
    >
      <WizardContent />
    </Suspense>
  );
}