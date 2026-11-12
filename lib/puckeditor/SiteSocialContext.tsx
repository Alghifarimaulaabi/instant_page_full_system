"use client";

import React, { createContext, useContext } from "react";

export interface SiteSocialContextValue {
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
}

const SiteSocialContext = createContext<SiteSocialContextValue>({
  socialWhatsapp: null,
  socialInstagram: null,
});

export function SiteSocialProvider({
  socialWhatsapp = null,
  socialInstagram = null,
  children,
}: SiteSocialContextValue & { children?: React.ReactNode }) {
  return (
    <SiteSocialContext.Provider value={{ socialWhatsapp, socialInstagram }}>
      {children ?? null}
    </SiteSocialContext.Provider>
  );
}

export function useSiteSocial(): SiteSocialContextValue {
  return useContext(SiteSocialContext);
}
