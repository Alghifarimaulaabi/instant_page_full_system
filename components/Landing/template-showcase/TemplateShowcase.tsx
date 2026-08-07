"use client";

import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, LayoutTemplate } from "lucide-react";
import {
  TEMPLATE_ITEMS,
  CategoryType,
  TemplateItem,
} from "./templateData";
import TemplateFilterTabs from "./TemplateFilterTabs";
import TemplateCard from "./TemplateCard";

export function TemplateShowcase() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("Semua");
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter templates based on active category tab
  const filteredTemplates = useMemo(() => {
    if (activeCategory === "Semua") {
      return TEMPLATE_ITEMS;
    }
    return TEMPLATE_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Reset current index when category tab changes
  const handleCategorySelect = (category: CategoryType) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  // Next / Prev slide handlers with loop cycling
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredTemplates.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === filteredTemplates.length - 1 ? 0 : prev + 1
    );
  };

  const currentTemplate: TemplateItem | undefined =
    filteredTemplates[currentIndex] || filteredTemplates[0];

  return (
    <section id="template" className="bg-[var(--ip-background)] py-20 md:py-28 border-t border-[var(--ip-border)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header: 2 Columns (Title & Tabs on Left, Navigation Buttons on Right) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          {/* Left Top: Eyebrow, Heading, Description, & Filter Tabs */}
          <div className="flex-1 max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1E9E6A]/10 text-[#1E9E6A] border border-[#1E9E6A]/20 mb-4">
              <LayoutTemplate className="w-3.5 h-3.5" />
              Koleksi Template
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#12352A] mb-3">
              Pilih Template yang Sesuai dengan Bisnis Anda
            </h2>

            {/* Short Description */}
            <p className="text-base sm:text-lg text-[#5B6B63] leading-relaxed mb-2">
              Berbagai pilihan desain template profesional yang siap pakai dan sudah dioptimasi untuk menghasilkan konversi tinggi.
            </p>

            {/* Filter Tabs */}
            <TemplateFilterTabs
              activeCategory={activeCategory}
              onSelectCategory={handleCategorySelect}
            />
          </div>

          {/* Right Top: Previous / Next Circular Navigation Buttons */}
          <div className="flex items-center gap-3 self-end lg:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Template Sebelumnya"
              className="w-12 h-12 rounded-full border border-[var(--ip-border)] bg-white text-[#12352A] flex items-center justify-center hover:bg-[#12352A] hover:text-white hover:border-[#12352A] transition-all duration-200 shadow-xs cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Template Selanjutnya"
              className="w-12 h-12 rounded-full border border-[var(--ip-border)] bg-white text-[#12352A] flex items-center justify-center hover:bg-[#12352A] hover:text-white hover:border-[#12352A] transition-all duration-200 shadow-xs cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Main Showcase Card */}
        {currentTemplate && (
          <TemplateCard
            item={currentTemplate}
            currentIndex={currentIndex}
            totalItems={filteredTemplates.length}
          />
        )}
      </div>
    </section>
  );
}

export default TemplateShowcase;
