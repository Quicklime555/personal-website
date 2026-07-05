"use client";

import { content } from "@/data/content";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Dream() {
  const { locale } = useSiteLocale();
  const th = content.thinking;
  const paragraphs = locale === "zh" ? th.dream.map((item) => item.zh) : siteCopy.dream.en;

  return (
    <section id="dream" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(siteCopy.dream.title, locale)}
        </SectionTitle>
        <div className="space-y-5">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-4xl text-xl font-medium leading-9 text-neutral-700">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}



