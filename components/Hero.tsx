import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { Board3DLazy } from "./Board3DLazy";

export function Hero() {
  return (
    <header className="grid items-center gap-10 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-6">
      <div className="lg:order-2">
        <Board3DLazy />
      </div>

      <div className="lg:order-1">
        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.02] text-ink-text">
          Samawit
          <br />
          Theerakunchaikit
        </h1>
        <p className="mt-4 text-ink-muted">
          {profile.role} in {profile.location}. Friends call me Mon.
        </p>

        <p className="mt-10 max-w-xl font-display text-2xl sm:text-4xl leading-[1.15] text-ink-text">
          {profile.headline}
        </p>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{profile.summary}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            See projects
          </a>
          <ExternalLink href={profile.linkedin} className="btn">
            LinkedIn
          </ExternalLink>
          <ExternalLink href={profile.github} className="btn">
            GitHub
          </ExternalLink>
          <a href={`mailto:${profile.email}`} className="btn">
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
