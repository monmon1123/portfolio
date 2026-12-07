import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-display text-lg text-ink-text">{s.group}</dt>
            <dd className="mt-2 leading-relaxed text-ink-soft">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
