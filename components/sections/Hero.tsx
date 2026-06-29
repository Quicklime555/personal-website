import { content } from "@/data/content";
import { Tag } from "@/components/ui/Tag";

export function Hero() {
  const h = content.hero;
  return (
    <section id="hero" className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-sm text-neutral-500">{h.school.zh}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900">
        {h.name.zh}
      </h1>
      <p className="mt-3 text-lg text-neutral-600">{h.title.zh}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {h.tags.map((tag) => (
          <Tag key={tag.zh}>{tag.zh}</Tag>
        ))}
      </div>
      <p className="mt-8 text-base italic text-neutral-500">“{h.quote.zh}”</p>
      <div className="mt-8 flex gap-3">
        <a
          href="#thinking"
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
        >
          {h.ctaPrimary.zh}
        </a>
        <a
          href="#living"
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 hover:border-neutral-400"
        >
          {h.ctaSecondary.zh}
        </a>
      </div>
    </section>
  );
}
