"use client";

import React, { useState } from "react";

export function LanguageSwitcher() {
  const [lang, setLang] = useState<"JP" | "EN">("EN");

  const toggleLanguage = () => {
    setLang((prev) => (prev === "EN" ? "JP" : "EN"));
  };

  return (
    <div className="flex items-center gap-1.5 bg-[#F0EDE4] px-2.5 py-1 rounded-full text-xs font-semibold select-none border border-[var(--ip-border)]">
      <span
        className={`cursor-pointer transition-colors duration-150 ${
          lang === "JP"
            ? "text-[var(--ip-primary)] font-extrabold"
            : "text-[var(--ip-muted)] opacity-70 hover:opacity-100"
        }`}
        onClick={() => setLang("JP")}
      >
        JP
      </span>

      <button
        type="button"
        onClick={toggleLanguage}
        aria-label="Toggle language"
        className="relative inline-flex h-4 w-7 flex-shrink-0 cursor-pointer rounded-full border-1 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden"
        style={{
          backgroundColor: lang === "EN" ? "var(--ip-secondary)" : "#5B6B63",
        }}
      >
        <span
          className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
            lang === "EN" ? "translate-x-3" : "translate-x-0"
          }`}
        />
      </button>

      <span
        className={`cursor-pointer transition-colors duration-150 ${
          lang === "EN"
            ? "text-[var(--ip-primary)] font-extrabold"
            : "text-[var(--ip-muted)] opacity-70 hover:opacity-100"
        }`}
        onClick={() => setLang("EN")}
      >
        EN
      </span>
    </div>
  );
}

export default LanguageSwitcher;
