"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { TemplateItem } from "./templateData";

interface TemplateCardProps {
  item: TemplateItem;
  currentIndex: number;
  totalItems: number;
}

export function TemplateCard({
  item,
  currentIndex,
  totalItems,
}: TemplateCardProps) {
  const formattedCurrentIndex = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalItems).padStart(2, "0");

  return (
    <div className="bg-[#12352A] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-white/10 text-white overflow-hidden transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Large Website/Template Preview Mockup */}
        <div className="lg:col-span-7 w-full">
          <div className="relative rounded-2xl overflow-hidden bg-white/5 border border-white/15 shadow-2xl group">
            {/* Mockup Window Top Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0F2A22] border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-[#D24A43]/80" />
              <div className="w-3 h-3 rounded-full bg-[#E0A100]/80" />
              <div className="w-3 h-3 rounded-full bg-[#1E9E6A]/80" />
              <div className="ml-2 flex-1 bg-white/10 rounded-md px-3 py-1 text-[11px] text-white/50 truncate font-mono">
                instan.page/template/{item.id}
              </div>
            </div>

            {/* Template Image Display */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-slate-900 overflow-hidden">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Template Info & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            {/* Small Category Badge / Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#1E9E6A]/20 text-[#34C285] border border-[#1E9E6A]/30 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#34C285]" />
              {item.badge}
            </div>

            {/* Template Title */}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight leading-tight">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
              {item.description}
            </p>

            {/* Feature Checklist */}
            <div className="space-y-3 mb-8">
              {item.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1E9E6A] flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-sm">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm text-white/90 font-medium leading-snug">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions & Slide Index Counter */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* CTA Button */}
            <Link
              href={item.ctaHref}
              className="bg-[#1E9E6A] hover:bg-[#178458] text-white px-7 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>{item.ctaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            {/* Slide Index Counter */}
            <div className="flex items-center justify-end font-mono tracking-widest text-sm text-white/70 font-bold self-end sm:self-center">
              <span className="text-[#34C285] font-extrabold text-base">
                {formattedCurrentIndex}
              </span>
              <span className="mx-1 text-white/40">/</span>
              <span className="text-white/60">{formattedTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TemplateCard;
