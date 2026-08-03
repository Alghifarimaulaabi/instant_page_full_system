"use client";

import React from "react";

interface FloatingStatCardProps {
  icon?: React.ReactNode;
  value: string;
  label: string;
  sublabel?: string;
  positionClass: string; // e.g. "top-4 -left-4 sm:-left-8" or "bottom-8 -right-4 sm:-right-8"
  animationClass?: string; // e.g. "animate-float-slow" or "animate-float-slow-reverse"
}

export function FloatingStatCard({
  icon,
  value,
  label,
  sublabel,
  positionClass,
  animationClass = "animate-float-slow",
}: FloatingStatCardProps) {
  return (
    <div
      className={`absolute z-20 bg-white/95 backdrop-blur-md border border-[var(--ip-border)] p-3.5 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3.5 ${positionClass} ${animationClass}`}
    >
      {icon && (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#F4FAF7] border border-[#1E9E6A]/20 text-[#1E9E6A] flex items-center justify-center font-bold text-lg flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg sm:text-xl font-extrabold text-[#12352A] tracking-tight">
            {value}
          </span>
          {sublabel && (
            <span className="text-[10px] font-semibold text-[#1E9E6A] bg-[#1E9E6A]/10 px-1.5 py-0.5 rounded-full">
              {sublabel}
            </span>
          )}
        </div>
        <span className="text-xs font-medium text-[#5B6B63] whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
}

export default FloatingStatCard;
