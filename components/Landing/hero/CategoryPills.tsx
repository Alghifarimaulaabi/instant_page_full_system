"use client";

import React, { useState } from "react";

const categories = ["Produk", "Jasa", "Event", "Kelas", "Campaign"];

export function CategoryPills() {
  const [activeCategory, setActiveCategory] = useState<string>("Produk");

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-[#12352A] text-white shadow-xs"
                : "bg-white text-[#5B6B63] hover:text-[#12352A] hover:bg-[#EAE5D9] border border-[var(--ip-border)]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryPills;
