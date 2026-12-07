import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      {experience.map((e) => (
        <article
          key={e.company}
          className="mt-10 grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12"
        >
          <div>
            <h3 className="font-display text-2xl text-ink-text">{e.role}</h3>
            <p className="mt-2 text-ink-soft">{e.company}</p>
            <p className="mt-1 text-ink-muted">{e.period}</p>
          </div>
          <div>
            <p className="text-ink-soft">{e.summary}</p>
            <ul className="mt-4 space-y-2 text-ink-soft">
              {e.points.map((pt) => (
                <li key={pt} className="bullet">
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
