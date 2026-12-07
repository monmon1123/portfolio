import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";

export function Contact() {
  return (
    <section id="contact" className="section pb-24">
      <h2 className="section-title">Get in touch</h2>
      <p className="mt-6 max-w-[55ch] text-lg text-ink-soft">
        Open to internships, co-op and junior roles in web development and data. Email is the fastest
        way to reach me.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block break-all font-display text-2xl sm:text-4xl text-ink-text underline decoration-tile-green decoration-2 underline-offset-8 hover:decoration-4"
      >
        {profile.email}
      </a>
      <p className="mt-6 flex flex-wrap gap-6">
        <ExternalLink href={profile.linkedin} className="text-link">
          LinkedIn
        </ExternalLink>
        <ExternalLink href={profile.github} className="text-link">
          {profile.github.replace("https://", "")}
        </ExternalLink>
      </p>
      <footer className="mt-24 text-sm text-ink-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
