import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Doing() {
  const d = content.doing;
  return (
    <section id="doing" className="bg-neutral-50">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <SectionTitle>{d.nowTitle.zh}</SectionTitle>
        <ul className="space-y-3">
          {d.now.map((n) => (
            <li key={n.zh} className="text-neutral-700">
              — {n.zh}
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <SectionTitle>{d.projectsTitle.zh}</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {d.projects.map((p) => (
              <div
                key={p.name.zh}
                className="rounded-xl border border-dashed border-neutral-300 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-neutral-900">{p.name.zh}</h3>
                  <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500">
                    {p.status.zh}
                  </span>
                </div>
                <p className="mt-3 text-sm text-neutral-400">{p.placeholder.zh}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <SectionTitle>{d.timelineTitle.zh}</SectionTitle>
          <ul className="space-y-3">
            {d.timeline.map((item) => (
              <li key={item.date} className="flex gap-4 text-neutral-700">
                <span className="w-20 shrink-0 font-mono text-sm text-neutral-400">
                  {item.date}
                </span>
                <span>{item.text.zh}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
