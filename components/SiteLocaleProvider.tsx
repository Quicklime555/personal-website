"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "@/data/content";

type SiteLocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const SiteLocaleContext = createContext<SiteLocaleContextValue | null>(null);

export function SiteLocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh");

  return (
    <SiteLocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </SiteLocaleContext.Provider>
  );
}

export function useSiteLocale() {
  const context = useContext(SiteLocaleContext);
  if (!context) {
    throw new Error("useSiteLocale must be used within SiteLocaleProvider");
  }
  return context;
}
