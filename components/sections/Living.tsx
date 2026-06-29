import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";

export function Living() {
  const l = content.living;
  return (
    <section id="living" className="mx-auto max-w-4xl px-6 py-20">
      <SectionTitle>{l.hobbiesTitle.zh}</SectionTitle>
      <div className="flex flex-wrap gap-2">
        {l.hobbies.map((h) => (
          <Tag key={h.zh}>{h.zh}</Tag>
        ))}
      </div>

      <div className="mt-14">
        <SectionTitle>{l.contactTitle.zh}</SectionTitle>
        <ul className="space-y-2">
          {l.contacts.map((c) => (
            <li key={c.label} className="text-neutral-700">
              <span className="text-neutral-400">{c.label}：</span>
              <a href={c.href} className="hover:text-neutral-900">
                {c.value}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <SectionTitle>{l.collabTitle.zh}</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {l.collabDirections.map((c) => (
            <Tag key={c.zh}>{c.zh}</Tag>
          ))}
        </div>
        <p className="mt-4 text-neutral-600">{l.collabStyle.zh}</p>
      </div>
    </section>
  );
}
