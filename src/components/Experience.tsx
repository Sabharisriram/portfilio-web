import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="py-28 border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-content">
          Experience
        </h2>

        <ol className="mt-14 relative border-l border-[var(--line-strong)] ml-1">
          {experience.map((e, i) => (
            <li key={e.period} className="relative pl-10 pb-14 last:pb-0">
              {/* node */}
              <span
                className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ${
                  i === 0 ? "bg-ok dot-live" : "bg-dim"
                }`}
              />
              <div className="font-mono text-xs text-trace">{e.period}</div>
              <h3 className="mt-2 text-xl font-semibold text-content">
                {e.role}{" "}
                <span className="text-muted font-normal">· {e.org}</span>
              </h3>
              <p className="mt-3 text-muted leading-relaxed max-w-2xl">
                {e.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
