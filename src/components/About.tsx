import { about, hero } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-28 border-t border-[var(--line)] scroll-mt-8">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-content">
          {about.heading}
        </h2>

        <div className="mt-10 grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-20">
          {/* bio */}
          <div>
            <p className="text-xl sm:text-2xl leading-snug text-content max-w-2xl">
              {about.lead}
            </p>
            {about.paragraphs.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="mt-5 text-lg text-muted leading-relaxed max-w-prose"
              >
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Open my resume
                <ArrowUpRight size={15} strokeWidth={2.4} />
              </a>
              {about.profiles.map((pr) => (
                <a
                  key={pr.label}
                  href={pr.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-under text-sm text-content"
                >
                  {pr.label}
                </a>
              ))}
            </div>
          </div>

          {/* facts */}
          <div className="self-start">
            <dl className="border-t border-[var(--line-strong)]">
              {about.facts.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[92px_1fr] gap-4 py-4 border-b border-[var(--line)]"
                >
                  <dt className="text-sm text-dim">{f.label}</dt>
                  <dd className="text-content leading-snug">{f.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[92px_1fr] gap-4 py-4 border-b border-[var(--line)]">
                <dt className="text-sm text-dim">Certified</dt>
                <dd>
                  <ul className="space-y-1.5">
                    {about.certifications.map((c) => (
                      <li key={c.name} className="leading-snug">
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-under text-content"
                        >
                          {c.name}
                        </a>
                        <span className="text-dim">, {c.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
