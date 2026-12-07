import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";

const WORD = "SAMAWIT";

export function Hero() {
  return (
    <header className="pt-20 pb-16 sm:pt-28 sm:pb-24">
      <h1 className="sr-only">{profile.name}</h1>
      <div className="tiles" aria-hidden="true">
        {WORD.split("").map((ch, i) => (
          <span key={i} className="tile" style={{ ["--i" as string]: i }}>
            <span className="tile-face tile-front" />
            <span className="tile-face tile-back">{ch}</span>
          </span>
        ))}
      </div>

      <p className="mt-8 font-display text-2xl sm:text-3xl text-ink-text">
        Theerakunchaikit <span className="text-ink-muted">(Mon)</span>
      </p>
      <p className="mt-2 text-ink-muted">
        {profile.role}, {profile.location}
      </p>

      <p className="mt-10 max-w-2xl font-display text-3xl sm:text-5xl leading-[1.1] text-ink-text">
        {profile.headline}
      </p>
      <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-soft">{profile.summary}</p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-primary">
          See projects
        </a>
        <ExternalLink href={profile.github} className="btn">
          GitHub
        </ExternalLink>
        <a href={`mailto:${profile.email}`} className="btn">
          Email me
        </a>
      </div>
    </header>
  );
}
