"use client";

import { content } from "@/data/content";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Beliefs() {
  const { locale } = useSiteLocale();
  const th = content.thinking;
  const beliefs = locale === "zh" ? th.beliefs.map((belief) => belief.zh) : siteCopy.beliefs.en;

  return (
    <section id="beliefs" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(siteCopy.beliefs.title, locale)}
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {beliefs.map((belief) => (
            <div
              key={belief}
              className="rounded-[24px] border border-neutral-200 bg-white/70 p-7 text-base font-medium leading-8 text-neutral-700 shadow-sm"
            >
              {belief}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



