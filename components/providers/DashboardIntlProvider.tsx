"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { NextIntlClientProvider } from "next-intl";
import idMessages from "@/messages/id.json";
import enMessages from "@/messages/en.json";

export type LocaleType = "id" | "en";

const messagesMap: Record<LocaleType, any> = {
  id: idMessages,
  en: enMessages,
};

interface DashboardLocaleContextValue {
  locale: LocaleType;
  setLocale: (next: LocaleType) => void;
  toggleLocale: () => void;
}

const DashboardLocaleContext = createContext<DashboardLocaleContextValue>({
  locale: "id",
  setLocale: () => {},
  toggleLocale: () => {},
});

export function useDashboardLocale() {
  return useContext(DashboardLocaleContext);
}

export function DashboardIntlProvider({
  children,
  initialLocale = "id",
}: {
  children: React.ReactNode;
  initialLocale?: LocaleType;
}) {
  const [locale, setLocaleState] = useState<LocaleType>(initialLocale);

  useEffect(() => {
    // Read from cookie first, then localStorage
    const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
    const cookieLocale = match ? (decodeURIComponent(match[1]) as LocaleType) : null;
    const localLocale = localStorage.getItem("NEXT_LOCALE") as LocaleType | null;
    const saved = (cookieLocale === "en" || cookieLocale === "id") ? cookieLocale : (localLocale === "en" || localLocale === "id") ? localLocale : null;

    if (saved && saved !== locale) {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.setAttribute("data-language", locale);
  }, [locale]);

  const setLocale = (nextLocale: LocaleType) => {
    setLocaleState(nextLocale);
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    localStorage.setItem("NEXT_LOCALE", nextLocale);
    document.documentElement.lang = nextLocale;
    document.documentElement.setAttribute("data-language", nextLocale);
  };

  const toggleLocale = () => {
    setLocale(locale === "id" ? "en" : "id");
  };

  return (
    <DashboardLocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      <NextIntlClientProvider
        locale={locale}
        messages={messagesMap[locale] || idMessages}
        key={locale}
      >
        {children}
      </NextIntlClientProvider>
    </DashboardLocaleContext.Provider>
  );
}
