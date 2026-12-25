import { about } from "@/data/content";
import Skills from "@/components/Skills";

export default function About() {
  return (
    <section id="about" className="py-28 border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-content leading-[1.02]">
            {about.heading}
          </h2>
          <div>
            {about.paragraphs.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="text-lg text-muted leading-relaxed mb-5 max-w-prose"
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <h3 className="mt-20 text-sm font-semibold text-content">
          How I build
        </h3>
        <div className="mt-4 grid md:grid-cols-3 gap-x-10 gap-y-8 border-t border-[var(--line-strong)] pt-8">
          {about.principles.map((pr) => (
            <div key={pr.title}>
              <p className="text-xl font-semibold text-content leading-snug">
                {pr.title}
              </p>
              <p className="mt-3 text-muted leading-relaxed">{pr.body}</p>
            </div>
          ))}
        </div>

        <Skills />
      </div>
    </section>
  );
}
