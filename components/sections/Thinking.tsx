import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Thinking() {
  const th = content.thinking;
  return (
    <section id="thinking" className="mx-auto max-w-4xl px-6 py-20">
      <SectionTitle>{th.beliefsTitle.zh}</SectionTitle>
      <ul className="space-y-3">
        {th.beliefs.map((b) => (
          <li key={b.zh} className="text-neutral-700">
            — {b.zh}
          </li>
        ))}
      </ul>

      <div className="mt-14">
        <SectionTitle>{th.knowledgeTitle.zh}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {th.knowledgeCards.map((card) => (
            <a
              key={card.title.zh}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-400 hover:shadow-sm"
            >
              <div className="text-2xl">{card.icon}</div>
              <h3 className="mt-3 font-semibold text-neutral-900">
                {card.title.zh}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">{card.desc.zh}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
