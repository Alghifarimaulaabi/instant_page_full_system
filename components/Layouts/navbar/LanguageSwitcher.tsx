"use client";

import React from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === "id" ? "en" : "id";
    router.replace(pathname, { locale: nextLocale });
  };

  const isEN = locale === "en";

  return (
    <div className="flex items-center gap-1.5 bg-[#F0EDE4] px-2.5 py-1 rounded-full text-xs font-semibold select-none border border-[var(--ip-border)]">
      <span
        className={`cursor-pointer transition-colors duration-150 ${
          !isEN
            ? "text-[var(--ip-primary)] font-extrabold"
            : "text-[var(--ip-muted)] opacity-70 hover:opacity-100"
        }`}
        onClick={() => {
          if (isEN) toggleLanguage();
        }}
      >
        ID
      </span>

      <button
        type="button"
        onClick={toggleLanguage}
        aria-label="Toggle language"
        className="relative inline-flex h-4 w-7 flex-shrink-0 cursor-pointer rounded-full border-1 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden"
        style={{
          backgroundColor: isEN ? "var(--ip-secondary)" : "#5B6B63",
        }}
      >
        <span
          className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
            isEN ? "translate-x-3" : "translate-x-0"
          }`}
        />
      </button>

      <span
        className={`cursor-pointer transition-colors duration-150 ${
          isEN
            ? "text-[var(--ip-primary)] font-extrabold"
            : "text-[var(--ip-muted)] opacity-70 hover:opacity-100"
        }`}
        onClick={() => {
          if (!isEN) toggleLanguage();
        }}
      >
        EN
      </span>
    </div>
  );
}

export default LanguageSwitcher;