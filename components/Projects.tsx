import { projects, type Project } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  );
}

function FeaturedRow({ p }: { p: Project }) {
  return (
    <article className="grid gap-4 border-t border-ink-line py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div>
        <h3 className="font-display text-2xl text-ink-text">{p.title}</h3>
        <p className="mt-2 text-ink-muted">{p.tagline}</p>
        {p.status && <p className="status mt-4">{p.status}</p>}
      </div>
      <div>
        <p className="max-w-[62ch] leading-relaxed text-ink-soft">{p.description}</p>
        <Stack items={p.stack} />
        {p.links && (
          <div className="mt-5 flex flex-wrap gap-4">
            {p.links.map((l) => (
              <ExternalLink key={l.href} href={l.href} className="text-link">
                {l.label}
              </ExternalLink>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Selected projects</h2>
      <div className="mt-6">
        {featured.map((p) => (
          <FeaturedRow key={p.title} p={p} />
        ))}
      </div>

      <h3 className="mt-16 font-display text-xl text-ink-text">Smaller builds</h3>
      <ul className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {other.map((p) => (
          <li key={p.title}>
            <p className="font-medium text-ink-text">{p.title}</p>
            <p className="mt-1 text-ink-soft">{p.description}</p>
            <p className="mt-2 text-sm text-ink-muted">{p.stack.join(", ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
