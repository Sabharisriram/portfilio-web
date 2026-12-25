import Image from "next/image";
import { projects, type Project, type Shot } from "@/data/content";
import FlowDiagram, { DiagramLegend } from "@/components/FlowDiagram";
import DeadReckoning from "@/components/DeadReckoning";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";

function Screenshot({ shot, priority }: { shot: Shot; priority?: boolean }) {
  return (
    <figure className="rounded-xl border border-[var(--line)] bg-panel overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[var(--line)]">
        <span className="h-2.5 w-2.5 rounded-full bg-[rgba(148,180,255,0.22)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[rgba(148,180,255,0.22)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[rgba(148,180,255,0.22)]" />
      </div>
      <a href={shot.src} target="_blank" rel="noopener noreferrer">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 1152px) 1104px, 100vw"
          priority={priority}
          className="w-full h-auto"
        />
      </a>
      <figcaption className="px-5 py-3 border-t border-[var(--line)] text-sm text-muted">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

function Architecture({ p }: { p: Project }) {
  return (
    <figure className="rounded-xl border border-[var(--line)] bg-[rgba(11,18,34,0.6)]">
      <div className="overflow-x-auto p-5">
        <div className="min-w-[760px]">
          <FlowDiagram
            diagram={p.diagram}
            uid={p.slug}
            label={`Architecture of ${p.name}`}
          />
        </div>
      </div>
      <figcaption className="px-5 py-3 border-t border-[var(--line)]">
        <p className="md:hidden mb-2 text-xs text-muted">
          Swipe sideways to see the whole diagram.
        </p>
        <DiagramLegend />
      </figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <section id="work" className="pt-28 border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-content">
          Selected work
        </h2>
        <p className="mt-5 text-lg text-muted leading-relaxed max-w-2xl">
          Four systems. Each opens into a full case study: the problem, how it
          works, and the decisions I&apos;d defend in a design review.
        </p>

        {/* jump list */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <a
                href={`#${p.slug}`}
                className="inline-block rounded-full border border-[var(--line-strong)] px-4 py-1.5 text-sm text-muted transition-colors hover:border-signal hover:text-signal"
              >
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {projects.map((p, idx) => {
        const lead = p.shots?.[0];
        const leadIsDiagram = !lead && !p.demo;
        return (
          <article
            key={p.slug}
            id={p.slug}
            className={`py-20 scroll-mt-16 ${idx > 0 ? "border-t border-[var(--line)]" : ""}`}
          >
            <div className="max-w-6xl mx-auto px-6">
              {/* title row */}
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                  <p className="font-mono text-sm text-trace">{p.kind}</p>
                  <h3 className="mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-content">
                    {p.name}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  {p.links.demo && (
                    <a
                      href={p.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-signal px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                    >
                      Open live demo
                      <ArrowUpRight size={15} strokeWidth={2.4} />
                    </a>
                  )}
                  {p.links.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line-strong)] px-4 py-2 text-sm font-semibold text-content transition-colors hover:border-signal hover:text-signal"
                    >
                      Read the code
                      <ArrowUpRight size={15} strokeWidth={2.4} />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-6 text-xl sm:text-2xl leading-snug text-content max-w-3xl">
                {p.headline}
              </p>

              {/* numbers */}
              <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-[var(--line)]">
                {p.metrics.map((m) => (
                  <div key={m.label} className="py-5 border-b border-[var(--line)]">
                    <dd className="font-mono text-3xl text-trace tabular-nums">
                      {m.value}
                    </dd>
                    <dt className="mt-1.5 text-sm text-muted">{m.label}</dt>
                  </div>
                ))}
              </dl>

              {/* lead visual: real screenshot, live demo, or the architecture */}
              <div className="mt-10">
                {lead && <Screenshot shot={lead} priority={idx === 0} />}
                {p.demo === "dead-reckoning" && <DeadReckoning />}
                {leadIsDiagram && <Architecture p={p} />}
              </div>

              {p.evidence && (
                <p className="mt-5 text-muted leading-relaxed max-w-3xl border-l-2 border-trace pl-4">
                  {p.evidence}
                </p>
              )}

              {/* full case study */}
              <details className="case mt-10">
                <summary className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-5 py-2.5 text-sm font-semibold text-content transition-colors hover:border-trace">
                  <span className="when-closed">Read the full case study</span>
                  <span className="when-open">Close the case study</span>
                  <ChevronDown size={16} className="chev" />
                </summary>

                <div className="mt-10 grid lg:grid-cols-2 gap-12 lg:gap-16">
                  <div>
                    <h4 className="text-sm font-semibold text-content">
                      The problem
                    </h4>
                    <p className="mt-2 text-muted leading-relaxed max-w-prose">
                      {p.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-content">
                      How it works
                    </h4>
                    <ol className="mt-3 space-y-3 max-w-prose">
                      {p.approach.map((step, i) => (
                        <li key={i} className="flex gap-4 text-muted leading-relaxed">
                          <span className="font-mono text-sm text-trace pt-0.5 tabular-nums">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {!leadIsDiagram && (
                  <div className="mt-12">
                    <Architecture p={p} />
                  </div>
                )}

                {p.shots?.slice(1).map((s) => (
                  <div key={s.src} className="mt-8">
                    <Screenshot shot={s} />
                  </div>
                ))}

                <h4 className="mt-12 text-sm font-semibold text-content">
                  Engineering decisions
                </h4>
                <div className="mt-3 border-t border-[var(--line)]">
                  {p.decisions.map((d, i) => (
                    <details
                      key={d.title}
                      className="decision border-b border-[var(--line)]"
                      open={i === 0}
                    >
                      <summary className="flex items-center justify-between gap-6 py-4 text-muted hover:text-content transition-colors">
                        <span className="text-base sm:text-lg font-medium">
                          {d.title}
                        </span>
                        <Plus size={18} className="chev shrink-0 text-dim" />
                      </summary>
                      <p className="pb-5 text-muted leading-relaxed max-w-prose">
                        {d.body}
                      </p>
                    </details>
                  ))}
                </div>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-[var(--line)] px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        );
      })}
    </section>
  );
}
