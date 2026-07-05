"use client";

import { useState } from "react";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Collab() {
  const { locale } = useSiteLocale();
  const [copied, setCopied] = useState<string | null>(null);
  const cards = siteCopy.collab.cards[locale];
  const buttons = siteCopy.contact.items[locale].slice(0, 2);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section id="collab" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(siteCopy.collab.title, locale)}
        </SectionTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-[30px] border border-neutral-200 bg-white/70 p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-2xl font-semibold text-neutral-900">{c.title}</h3>
              <p className="mt-3 text-base leading-8 text-neutral-600 sm:text-lg">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[34px] border border-neutral-200 bg-white/70 p-7 shadow-sm sm:p-10">
          <div className="section-kicker mb-3 text-neutral-500">{fromLocale(siteCopy.collab.kicker, locale)}</div>
          <div className="grid gap-6 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
            <div>
              <h3 className="serif-display text-balance text-4xl leading-tight text-neutral-900 sm:text-5xl">
                {fromLocale(siteCopy.collab.heading, locale)}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
                {fromLocale(siteCopy.collab.body, locale)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {buttons.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => handleCopy(c.label, c.value)}
                  className="rounded-full border border-neutral-300 bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
                >
                  {copied === c.label ? fromLocale(siteCopy.contact.copied, locale) : c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



