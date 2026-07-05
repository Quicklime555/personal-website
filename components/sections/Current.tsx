"use client";

import { content } from "@/data/content";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Current() {
  const { locale } = useSiteLocale();
  const th = content.thinking;
  const doing = locale === "zh" ? th.doing.map((item) => item.zh) : siteCopy.current.doingEn;
  const good = locale === "zh" ? th.good.map((item) => item.zh) : siteCopy.current.goodEn;

  return (
    <section id="current" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>{fromLocale(siteCopy.current.title, locale)}</SectionTitle>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[28px] border border-neutral-200 bg-white/70 p-6 shadow-sm sm:p-8">
            <div className="section-kicker mb-4 text-neutral-500">{fromLocale(siteCopy.current.doingLabel, locale)}</div>
            <ul className="space-y-4 text-base font-medium leading-8 text-neutral-700 sm:text-lg">
              {doing.map((item) => (
                <li key={item} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-neutral-200 bg-white/70 p-6 shadow-sm sm:p-8">
            <div className="section-kicker mb-4 text-neutral-500">{fromLocale(siteCopy.current.goodLabel, locale)}</div>
            <ul className="space-y-4 text-base font-medium leading-8 text-neutral-700 sm:text-lg">
              {good.map((item) => (
                <li key={item} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


