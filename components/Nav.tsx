"use client";

import { useState } from "react";
import { content, type Locale } from "@/data/content";
import { pick } from "@/lib/i18n";

export function Nav() {
  const [locale, setLocale] = useState<Locale>("zh");

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <span className="font-semibold text-neutral-900">Reed Zheng</span>
        <div className="flex items-center gap-5">
          {content.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              {pick(item.label, locale)}
            </a>
          ))}
          <button
            onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
            className="rounded-md border border-neutral-200 px-2 py-1 text-xs text-neutral-600 hover:text-neutral-900"
          >
            {locale === "zh" ? "EN" : "中"}
          </button>
        </div>
      </div>
    </nav>
  );
}
