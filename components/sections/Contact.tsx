"use client";

import { useState } from "react";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Contact() {
  const { locale } = useSiteLocale();
  const copy = siteCopy.contact;
  const contacts = copy.items[locale];
  const [copied, setCopied] = useState<string | null>(null);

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
    <section id="living" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(copy.title, locale)}
        </SectionTitle>
        <div className="grid gap-5 sm:grid-cols-2">
          {contacts.map((c) =>
            c.kind === "copy" ? (
              <button
                key={c.label}
                type="button"
                onClick={() => handleCopy(c.label, c.value)}
                className="flex items-center gap-4 rounded-[28px] border border-neutral-200 bg-white/70 p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
              >
                <span className="text-3xl">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-neutral-900">{c.label}</span>
                  <span className="mt-1 block truncate text-base text-neutral-500">
                    {copied === c.label ? fromLocale(copy.copied, locale) : c.value}
                  </span>
                </span>
              </button>
            ) : (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[28px] border border-neutral-200 bg-white/70 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
              >
                <span className="text-3xl">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-neutral-900">{c.label}</span>
                  <span className="mt-1 block truncate text-base text-neutral-500">
                    {fromLocale(copy.open, locale)}
                  </span>
                </span>
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}



