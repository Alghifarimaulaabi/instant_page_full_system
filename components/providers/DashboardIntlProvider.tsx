"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import idMessages from "@/messages/id.json";
import enMessages from "@/messages/en.json";

export type LocaleType = "id" | "en";

const messagesMap: Record<LocaleType, AbstractIntlMessages> = {
  id: idMessages as unknown as AbstractIntlMessages,
  en: enMessages as unknown as AbstractIntlMessages,
};

const localeListeners = new Set<() => void>();

function subscribeLocale(callback: () => void) {
  localeListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === "NEXT_LOCALE") callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    localeListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getSavedLocale(): LocaleType | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const cookieLocale = match ? decodeURIComponent(match[1]) : null;
  if (cookieLocale === "en" || cookieLocale === "id") return cookieLocale;
  const localLocale = localStorage.getItem("NEXT_LOCALE");
  if (localLocale === "en" || localLocale === "id") return localLocale;
  return null;
}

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
  const savedLocale = useSyncExternalStore<LocaleType | null>(
    subscribeLocale,
    getSavedLocale,
    () => null
  );
  const locale: LocaleType = savedLocale ?? initialLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.setAttribute("data-language", locale);
  }, [locale]);

  const setLocale = (nextLocale: LocaleType) => {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    localStorage.setItem("NEXT_LOCALE", nextLocale);
    document.documentElement.lang = nextLocale;
    document.documentElement.setAttribute("data-language", nextLocale);
    localeListeners.forEach((listener) => listener());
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
