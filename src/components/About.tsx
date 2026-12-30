import { about, hero } from "@/data/content";
import Section from "@/components/Section";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <Section id="about" title={about.heading}>
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20">
        {/* bio */}
        <div>
          <p className="lead max-w-[36ch]">{about.lead}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="prose mt-5 max-w-[62ch]">
              {p}
            </p>
          ))}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={hero.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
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
                className="link-under text-sm font-semibold"
              >
                {pr.label}
              </a>
            ))}
          </div>
        </div>

        {/* facts table */}
        <dl className="self-start border-t border-fg">
          {about.facts.map((f) => (
            <div
              key={f.label}
              className="grid grid-cols-[88px_1fr] gap-4 py-4 border-b border-rule"
            >
              <dt className="note pt-0.5">{f.label}</dt>
              <dd className="text-[0.95rem] text-fg leading-snug">{f.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[88px_1fr] gap-4 py-4 border-b border-rule">
            <dt className="note pt-0.5">Certified</dt>
            <dd>
              <ul className="space-y-1.5 text-[0.95rem]">
                {about.certifications.map((c) => (
                  <li key={c.name} className="leading-snug">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-under"
                    >
                      {c.name}
                    </a>
                    <span className="text-soft">, {c.issuer}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
