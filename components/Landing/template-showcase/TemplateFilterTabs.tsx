"use client";

import React from "react";
import { CATEGORIES, CategoryType } from "./templateData";

interface TemplateFilterTabsProps {
  activeCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
}

export function TemplateFilterTabs({
  activeCategory,
  onSelectCategory,
}: TemplateFilterTabsProps) {
  return (
    <div className="flex items-center gap-2 mt-4 sm:mt-6 overflow-x-auto sm:flex-wrap pb-2 sm:pb-0 scrollbar-none w-full">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-95 ${
              isActive
                ? "bg-[#12352A] text-white shadow-xs"
                : "bg-white text-[#5B6B63] hover:text-[#12352A] hover:bg-[#F7F4EC] border border-[var(--ip-border)]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default TemplateFilterTabs;
