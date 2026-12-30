import { hero } from "@/data/content";
import SystemPanel from "@/components/SystemPanel";

export default function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-24">
      <div className="graph absolute inset-x-0 top-0 h-[620px] pointer-events-none" />

      <div className="doc relative">
        <h1 className="display max-w-[15ch] text-[clamp(2.7rem,8.2vw,6.6rem)] text-fg">
          {hero.headline}
        </h1>

        {/* title block: the document's front matter */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t-2 border-fg">
          {hero.frontMatter.map((f) => (
            <div
              key={f.label}
              className="py-4 pr-6 border-b border-rule-strong"
            >
              <dt className="note">{f.label}</dt>
              <dd className="mt-1 text-[0.95rem] font-semibold text-fg leading-snug">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-16 items-end">
          <p className="lead max-w-[34ch] sm:max-w-[44ch]">{hero.subtext}</p>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <a href={hero.ctas.primary.href} className="btn btn-solid">
              {hero.ctas.primary.label}
            </a>
            <a href={hero.ctas.ghost.href} className="btn btn-line">
              {hero.ctas.ghost.label}
            </a>
          </div>
        </div>

        <figure className="mt-16">
          <SystemPanel />
          <figcaption className="mt-4 row">
            <span className="label">Fig. 1</span>
            <span className="text-sm text-body max-w-3xl leading-relaxed">
              A working model of the promotion engine from my Shadow LLM
              Platform, running in your browser with the real thresholds. Switch
              strategy, or degrade the candidate and watch the rollback guard cut
              its traffic to zero.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
