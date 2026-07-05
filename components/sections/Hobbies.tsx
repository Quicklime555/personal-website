"use client";

import { content } from "@/data/content";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Hobbies() {
  const { locale } = useSiteLocale();
  const th = content.thinking;
  const hobbies = locale === "zh" ? th.hobbies.map((item) => item.text.zh) : siteCopy.hobbies.tagsEn;
  const cards =
    locale === "zh"
      ? th.lifeCards.map((item) => ({ title: item.title.zh, desc: item.desc.zh }))
      : siteCopy.hobbies.cardsEn;

  return (
    <section id="hobbies" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(siteCopy.hobbies.title, locale)}
        </SectionTitle>
        <div className="flex flex-wrap gap-3">
          {hobbies.map((hobby, index) => (
            <span
              key={`${hobby}-${index}`}
              className="rounded-full border border-neutral-300 bg-white/80 px-4 py-2.5 text-base font-medium text-neutral-700"
            >
              {locale === "zh" ? <span className="mr-2">{th.hobbies[index]?.icon}</span> : null}
              {hobby}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          {cards.map((card) => (
            <div key={card.title} className="rounded-[24px] border border-neutral-200 bg-neutral-50/80 p-5">
              <h3 className="text-xl font-semibold text-neutral-900">{card.title}</h3>
              <p className="mt-3 text-base leading-8 text-neutral-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



