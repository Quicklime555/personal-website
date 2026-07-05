"use client";

import { useState } from "react";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Living() {
  const { locale } = useSiteLocale();
  const [copied, setCopied] = useState<string | null>(null);
  const contacts = siteCopy.contact.items[locale];
  const collabs = siteCopy.collab.cards[locale];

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
      <div className="section-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <SectionTitle>{fromLocale(siteCopy.contact.title, locale)}</SectionTitle>
            <p className="max-w-md text-base leading-8 text-neutral-600 sm:text-lg">
              {locale === "zh"
                ? "如果你想聊 AI 产品、Agent、黑客松、城市流动、音乐或任何有意思的话题，这里就是入口。"
                : "If you want to talk about AI products, agents, hackathons, city moves, music, or anything interesting, this is the entry point."}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {contacts.map((c) =>
              c.kind === "copy" ? (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => handleCopy(c.label, c.value)}
                  className="flex items-center gap-4 rounded-[28px] border border-neutral-200 bg-white/70 p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
                >
                  <span className="text-3xl">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-neutral-900">
                      {c.label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-neutral-500">
                      {copied === c.label ? fromLocale(siteCopy.contact.copied, locale) : c.value}
                    </span>
                  </span>
                </button>
              ) : (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-[28px] border border-neutral-200 bg-white/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
                >
                  <span className="text-3xl">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-neutral-900">
                      {c.label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-neutral-500">
                      {fromLocale(siteCopy.contact.open, locale)}
                    </span>
                  </span>
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-16">
          <SectionTitle>{fromLocale(siteCopy.collab.title, locale)}</SectionTitle>
          <div className="grid gap-4 lg:grid-cols-2">
            {collabs.map((c) => (
              <div
                key={c.title}
                className="rounded-[30px] border border-neutral-200 bg-white/70 p-6 shadow-sm sm:p-8"
              >
                <h3 className="text-xl font-semibold text-neutral-900">{c.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
