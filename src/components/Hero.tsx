import { hero } from "@/data/content";
import SystemPanel from "@/components/SystemPanel";

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 overflow-hidden">
      <div className="blueprint absolute inset-0 pointer-events-none" />
      <div
        className="absolute -top-40 right-[-12%] h-[560px] w-[760px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(125,214,255,0.10) 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-panel px-3.5 py-1.5">
          <span className="dot-live h-1.5 w-1.5 rounded-full bg-ok" />
          <span className="font-mono text-xs text-muted">{hero.badge}</span>
        </div>

        <h1 className="mt-7 max-w-5xl text-[clamp(2.5rem,7.2vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-content">
          {hero.headline}
        </h1>

        <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end">
          <p className="text-lg sm:text-xl text-muted leading-relaxed max-w-2xl">
            {hero.subtext}
          </p>
          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <a
              href={hero.ctas.primary.href}
              className="rounded-md bg-signal px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {hero.ctas.primary.label}
            </a>
            <a
              href={hero.ctas.ghost.href}
              className="rounded-md border border-[var(--line-strong)] px-6 py-3 text-sm font-semibold text-content transition-colors hover:border-signal hover:text-signal"
            >
              {hero.ctas.ghost.label}
            </a>
          </div>
        </div>

        <div className="mt-16">
          <SystemPanel />
        </div>
      </div>
    </section>
  );
}
