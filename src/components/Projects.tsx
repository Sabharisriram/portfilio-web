import Image from "next/image";
import { projects, type Project, type Shot } from "@/data/content";
import FlowDiagram, { DiagramLegend } from "@/components/FlowDiagram";
import DeadReckoning from "@/components/DeadReckoning";
import Section from "@/components/Section";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";

function Caption({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <figcaption className="mt-3 flex gap-4 text-sm leading-relaxed">
      <span className="label shrink-0">Fig. {n}</span>
      <span className="text-body">{children}</span>
    </figcaption>
  );
}

function Screenshot({ shot, n, priority }: { shot: Shot; n: string; priority?: boolean }) {
  return (
    <figure>
      <a
        href={shot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-md overflow-hidden border border-rule-strong bg-sheet shadow-[0_24px_50px_-28px_rgba(11,16,32,0.45)]"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 1200px) 940px, 100vw"
          priority={priority}
          className="w-full h-auto"
        />
      </a>
      <Caption n={n}>{shot.caption}</Caption>
    </figure>
  );
}

function Architecture({ p, n }: { p: Project; n: string }) {
  return (
    <figure>
      <div className="rounded-md border border-rule-strong bg-sheet">
        <div className="overflow-x-auto p-5">
          <div className="min-w-[760px]">
            <FlowDiagram
              diagram={p.diagram}
              uid={p.slug}
              label={`Architecture of ${p.name}`}
            />
          </div>
        </div>
        <div className="px-5 py-3 border-t border-rule">
          <p className="md:hidden mb-2 text-xs text-body">
            Swipe sideways to see the whole diagram.
          </p>
          <DiagramLegend />
        </div>
      </div>
      <Caption n={n}>Architecture of {p.name}.</Caption>
    </figure>
  );
}

// Fig. 1 is the simulator in the hero. Each project's lead visual takes the
// next number; figures inside its case study take that number plus a letter.
const figureLabels = projects.map((p, idx) => {
  const n = idx + 2;
  const leadIsDiagram = !p.shots?.[0] && !p.demo;
  const letters = "abcdef";
  let i = 0;
  const arch = leadIsDiagram ? `${n}` : `${n}${letters[i++]}`;
  const extra = (p.shots?.slice(1) ?? []).map(() => `${n}${letters[i++]}`);
  return { lead: `${n}`, arch, extra };
});

export default function Projects() {

  return (
    <Section
      id="work"
      title="Selected work"
      intro="Four systems. Each opens into a full case study: the problem, how it works, and the decisions I'd defend in a design review."
    >
      {/* contents */}
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-fg">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-rule lg:border-b-0 lg:border-r lg:last:border-r-0 lg:pr-5 lg:pl-5 lg:first:pl-0">
            <a href={`#${p.slug}`} className="group block py-4">
              <span className="note">{p.kind}</span>
              <span className="mt-1 flex items-center justify-between gap-2 font-bold text-fg group-hover:text-accent transition-colors">
                {p.name}
                <ChevronDown size={16} className="shrink-0 text-soft group-hover:text-accent" />
              </span>
            </a>
          </li>
        ))}
      </ol>

      {projects.map((p, idx) => {
        const lead = p.shots?.[0];
        const leadIsDiagram = !lead && !p.demo;
        const { lead: leadFig, arch: archFig, extra: extraFigs } = figureLabels[idx];

        return (
          <article key={p.slug} id={p.slug} className="scroll-mt-20 mt-20 pt-10 border-t border-rule-strong">
            <div className="row">
              {/* margin: what kind of thing this is, and where to find it */}
              <aside className="flex flex-row flex-wrap items-center gap-x-5 gap-y-2 lg:flex-col lg:items-start lg:gap-3 lg:pt-2">
                <span className="note !text-accent">{p.kind}</span>
                {p.links.github && (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-under text-sm font-semibold inline-flex items-center gap-1"
                  >
                    Read the code
                    <ArrowUpRight size={14} strokeWidth={2.4} />
                  </a>
                )}
                {p.links.demo && (
                  <a
                    href={p.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-under text-sm font-semibold inline-flex items-center gap-1"
                  >
                    Open live demo
                    <ArrowUpRight size={14} strokeWidth={2.4} />
                  </a>
                )}
              </aside>

              <div className="min-w-0">
                <h3 className="display-2 text-[clamp(1.9rem,4.4vw,3.3rem)] text-fg">
                  {p.name}
                </h3>
                <p className="lead mt-4 max-w-[38ch]">{p.headline}</p>

                {/* numbers */}
                <dl className="mt-9 grid grid-cols-2 lg:grid-cols-4 border-t border-fg">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="py-4 pr-5 border-b border-rule">
                      <dd className="font-mono text-[1.9rem] leading-none text-accent tabular-nums">
                        {m.value}
                      </dd>
                      <dt className="mt-2 text-sm text-body leading-snug">{m.label}</dt>
                    </div>
                  ))}
                </dl>

                {/* lead visual: real screenshot, live demo, or the architecture */}
                <div className="mt-10">
                  {lead && <Screenshot shot={lead} n={leadFig} priority={false} />}
                  {p.demo === "dead-reckoning" && (
                    <figure>
                      <DeadReckoning />
                      <Caption n={leadFig}>
                        The re-planning math from Payanam&apos;s backend, running
                        here. Move the sliders to push a stop later.
                      </Caption>
                    </figure>
                  )}
                  {leadIsDiagram && <Architecture p={p} n={leadFig} />}
                </div>

                {p.evidence && (
                  <p className="prose mt-8 max-w-[64ch] border-l-2 border-accent pl-5">
                    {p.evidence}
                  </p>
                )}

                {/* full case study */}
                <details className="case mt-9">
                  <summary className="btn btn-line">
                    <span className="when-closed">Read the full case study</span>
                    <span className="when-open">Close the case study</span>
                    <ChevronDown size={16} className="chev" />
                  </summary>

                  <div className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14">
                    <div>
                      <h4 className="label">The problem</h4>
                      <p className="prose mt-2">{p.problem}</p>
                    </div>
                    <div>
                      <h4 className="label">How it works</h4>
                      <ol className="mt-3 space-y-3">
                        {p.approach.map((step, i) => (
                          <li key={i} className="flex gap-4">
                            <span className="font-mono text-sm text-accent pt-1 tabular-nums">
                              {i + 1}
                            </span>
                            <span className="prose">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {!leadIsDiagram && (
                    <div className="mt-12">
                      <Architecture p={p} n={archFig} />
                    </div>
                  )}

                  {p.shots?.slice(1).map((s, i) => (
                    <div key={s.src} className="mt-10">
                      <Screenshot shot={s} n={extraFigs[i]} />
                    </div>
                  ))}

                  <h4 className="label mt-12">Engineering decisions</h4>
                  <div className="mt-3 border-t border-fg">
                    {p.decisions.map((d, i) => (
                      <details
                        key={d.title}
                        className="decision border-b border-rule"
                        open={i === 0}
                      >
                        <summary className="flex items-center justify-between gap-6 py-4 text-fg hover:text-accent transition-colors">
                          <span className="text-lg font-bold">{d.title}</span>
                          <Plus size={18} className="chev shrink-0 text-soft" />
                        </summary>
                        <p className="prose pb-5 max-w-[66ch]">{d.body}</p>
                      </details>
                    ))}
                  </div>

                  <ul className="mt-8 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-sm border border-rule-strong bg-sheet px-2.5 py-1 font-mono text-[11px] text-body"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          </article>
        );
      })}
    </Section>
  );
}
