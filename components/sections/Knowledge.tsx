"use client";

import { content } from "@/data/content";
import { useSiteLocale } from "@/components/SiteLocaleProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { fromLocale, siteCopy } from "@/lib/siteCopy";

export function Knowledge() {
  const { locale } = useSiteLocale();
  const th = content.thinking;
  const cards =
    locale === "zh"
      ? th.knowledgeCards.map((card) => ({
          icon: card.icon,
          title: card.title.zh,
          desc: card.desc.zh,
          href: card.href,
        }))
      : th.knowledgeCards.map((card, index) => ({
          icon: card.icon,
          title: siteCopy.knowledge.cardsEn[index]?.title ?? card.title.zh,
          desc: siteCopy.knowledge.cardsEn[index]?.desc ?? card.desc.zh,
          href: card.href,
        }));

  return (
    <section id="knowledge" className="relative py-24 sm:py-28">
      <div className="stack-wrap rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:p-10">
        <SectionTitle>
          {fromLocale(siteCopy.knowledge.title, locale)}
        </SectionTitle>
        <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[23rem] flex-col rounded-[30px] border border-neutral-200 bg-white/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{card.icon}</span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight text-neutral-900">
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-8 text-neutral-600">{card.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}



