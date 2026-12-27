import { approach } from "@/data/content";
import Skills from "@/components/Skills";

export default function Approach() {
  return (
    <section id="approach" className="py-28 border-t border-[var(--line)] scroll-mt-8">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-content">
          {approach.heading}
        </h2>
        <p className="mt-5 text-lg text-muted leading-relaxed max-w-2xl">
          {approach.lead}
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-x-10 gap-y-8 border-t border-[var(--line-strong)] pt-8">
          {approach.principles.map((pr) => (
            <div key={pr.title}>
              <h3 className="text-xl font-semibold text-content leading-snug">
                {pr.title}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">{pr.body}</p>
            </div>
          ))}
        </div>

        <Skills />
      </div>
    </section>
  );
}
