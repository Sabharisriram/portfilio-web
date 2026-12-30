"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import FlowDiagram from "@/components/FlowDiagram";
import type { Diagram } from "@/data/content";

/* ── The same rules as app/traffic_splitter/strategies.py ─────────────────── */

const MIN_RUNS = 10;
const ROLLBACK_SEMANTIC_FLOOR = 0.6;
const ROLLBACK_DIVERGENCE_CEILING = 0.15;
const PROMOTE_STEP = 10;

const STRATEGIES = {
  conservative: { label: "Conservative", semantic: 0.85, latency: 1.2 },
  aggressive: { label: "Aggressive", semantic: 0.75, latency: 1.5 },
} as const;

type StrategyKey = keyof typeof STRATEGIES;
type Action = "promote" | "hold" | "rollback" | "info";

type Stats = {
  runs: number;
  semantic: number;
  latencyRatio: number;
  divergence: number;
};

function evaluate(key: StrategyKey, s: Stats): { action: Action; reason: string } {
  const st = STRATEGIES[key];
  if (s.runs < MIN_RUNS) {
    return { action: "hold", reason: `insufficient data: ${s.runs}/${MIN_RUNS} runs in window` };
  }
  if (s.semantic < ROLLBACK_SEMANTIC_FLOOR) {
    return {
      action: "rollback",
      reason: `semantic ${s.semantic.toFixed(3)} dropped below rollback floor ${ROLLBACK_SEMANTIC_FLOOR}`,
    };
  }
  if (s.divergence > ROLLBACK_DIVERGENCE_CEILING) {
    return {
      action: "rollback",
      reason: `divergence rate ${(s.divergence * 100).toFixed(1)}% exceeds ceiling 15%`,
    };
  }
  if (s.semantic >= st.semantic) {
    if (s.latencyRatio < st.latency) {
      return {
        action: "promote",
        reason: `semantic ${s.semantic.toFixed(3)} >= ${st.semantic}, latency_ratio ${s.latencyRatio.toFixed(2)} < ${st.latency}`,
      };
    }
    return {
      action: "hold",
      reason: `semantic ${s.semantic.toFixed(3)} meets threshold but latency_ratio ${s.latencyRatio.toFixed(2)} >= ${st.latency}`,
    };
  }
  return {
    action: "hold",
    reason: `semantic ${s.semantic.toFixed(3)} below promote threshold ${st.semantic}`,
  };
}

/* ── Simulation state ─────────────────────────────────────────────────────── */

type LogLine = { id: number; action: Action; text: string };

type Sim = {
  traffic: number;
  stats: Stats;
  log: LogLine[];
  nextId: number;
  finished: boolean;
};

const INITIAL: Sim = {
  traffic: 20,
  stats: { runs: 46, semantic: 0.874, latencyRatio: 1.08, divergence: 0.04 },
  log: [
    { id: 1, action: "promote", text: "semantic 0.861 >= 0.85, latency_ratio 1.11 < 1.2 → traffic 0% → 10%" },
    { id: 2, action: "hold", text: "semantic 0.842 below promote threshold 0.85" },
    { id: 3, action: "promote", text: "semantic 0.874 >= 0.85, latency_ratio 1.08 < 1.2 → traffic 10% → 20%" },
  ],
  nextId: 4,
  finished: false,
};

function step(sim: Sim, strategy: StrategyKey, degraded: boolean): Sim {
  const push = (action: Action, text: string, s: Sim): Sim => ({
    ...s,
    log: [...s.log.slice(-3), { id: s.nextId, action, text }],
    nextId: s.nextId + 1,
  });

  // a finished experiment is followed by a fresh one
  if (sim.finished) {
    return push(
      "info",
      "new experiment created, shadow traffic 0%",
      {
        ...sim,
        traffic: 0,
        finished: false,
        stats: { runs: 4, semantic: 0.86, latencyRatio: 1.1, divergence: 0.04 },
      }
    );
  }

  const r = Math.random;
  const stats: Stats = degraded
    ? {
        runs: sim.stats.runs + 6,
        semantic: 0.47 + r() * 0.11,
        latencyRatio: 1.25 + r() * 0.4,
        divergence: 0.19 + r() * 0.12,
      }
    : {
        runs: sim.stats.runs + 6,
        semantic: 0.78 + r() * 0.16,
        latencyRatio: 0.95 + r() * 0.35,
        divergence: 0.02 + r() * 0.06,
      };

  const { action, reason } = evaluate(strategy, stats);
  let traffic = sim.traffic;
  let text = reason;
  let finished = false;

  if (action === "promote") {
    const after = Math.min(100, traffic + PROMOTE_STEP);
    text = `${reason} → traffic ${traffic}% → ${after}%`;
    traffic = after;
    finished = after === 100;
  } else if (action === "rollback") {
    text = `${reason} → traffic ${traffic}% → 0%`;
    traffic = 0;
  }

  let next = push(action, text, { ...sim, stats, traffic });
  if (finished) {
    next = push("info", "candidate at 100%: it is now the primary", { ...next, finished: true });
  }
  return next;
}

/* ── Diagram ──────────────────────────────────────────────────────────────── */

const DIAGRAM: Diagram = {
  width: 670,
  height: 185,
  nodes: [
    { id: "router", x: 20, y: 25, label: "ShadowRouter", sub: "takes every user request", tone: "core" },
    { id: "primary", x: 250, y: 25, label: "Primary model", sub: "the incumbent", tone: "ext" },
    { id: "resp", x: 480, y: 25, label: "Response", sub: "the user sees only this" },
    { id: "shadow", x: 250, y: 115, label: "Candidate model", sub: "mirrored in background", tone: "ext" },
    { id: "cmp", x: 480, y: 115, label: "Comparator", sub: "semantic + BLEU score", tone: "core" },
  ],
  edges: [
    { id: "p1", from: "router", to: "primary" },
    { id: "p2", from: "primary", to: "resp" },
    { id: "s1", from: "router", to: "shadow", async: true },
    { id: "s2", from: "shadow", to: "cmp", async: true },
  ],
};

const actionColor: Record<Action, string> = {
  promote: "text-ok",
  hold: "text-muted",
  rollback: "text-signal",
  info: "text-trace",
};

const RM_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(RM_QUERY).matches,
    () => false
  );
}

export default function SystemPanel() {
  const reduced = usePrefersReducedMotion();
  const [strategy, setStrategy] = useState<StrategyKey>("conservative");
  const [degraded, setDegraded] = useState(false);
  const [sim, setSim] = useState<Sim>(INITIAL);

  // keep the latest controls readable from the interval without restarting it
  const controls = useRef({ strategy, degraded });
  useEffect(() => {
    controls.current = { strategy, degraded };
  }, [strategy, degraded]);

  const advance = () =>
    setSim((prev) =>
      step(prev, controls.current.strategy, controls.current.degraded)
    );

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      if (!document.hidden) advance();
    }, 2600);
    return () => clearInterval(id);
  }, [reduced]);

  const { traffic, stats } = sim;
  const st = STRATEGIES[strategy];
  const shadowOpacity = traffic === 0 ? 0.25 : 0.45 + (traffic / 100) * 0.55;

  const readouts = [
    {
      k: "avg semantic similarity",
      v: stats.semantic.toFixed(3),
      note: `promote at ≥ ${st.semantic}`,
      bad: stats.semantic < ROLLBACK_SEMANTIC_FLOOR,
    },
    {
      k: "latency ratio",
      v: `${stats.latencyRatio.toFixed(2)}×`,
      note: `must stay < ${st.latency}×`,
      bad: false,
    },
    {
      k: "divergence rate",
      v: `${(stats.divergence * 100).toFixed(1)}%`,
      note: "roll back above 15%",
      bad: stats.divergence > ROLLBACK_DIVERGENCE_CEILING,
    },
    {
      k: "runs in window",
      v: String(stats.runs),
      note: `needs ${MIN_RUNS} to act`,
      bad: false,
    },
  ];

  return (
    <div className="instrument panel rounded-xl overflow-hidden">
      {/* title bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-[var(--line)]">
        <div className="flex items-center gap-2.5">
          <span className="dot-live inline-block h-2 w-2 rounded-full bg-ok" />
          <span className="text-sm font-semibold text-content">
            Shadow deployment, simulated live
          </span>
        </div>
        <span className="font-mono text-[11px] text-dim">
          rules ported from my promotion engine
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
        {/* left: the flow */}
        <div className="min-w-0 p-5 lg:border-r border-[var(--line)] flex flex-col">
          <div className="overflow-x-auto -mx-1 px-1 mb-4 md:mb-0">
            <div className="min-w-[540px]">
            <FlowDiagram
              diagram={DIAGRAM}
              uid="hero"
              label="Requests flow through the router to the primary model, while a share is mirrored in the background to the candidate model and scored by the comparator."
              dots={reduced ? [] : traffic > 0 ? ["p1", "p2", "s1", "s2"] : ["p1", "p2"]}
              edgeOpacity={{ s1: shadowOpacity, s2: shadowOpacity }}
            />
            </div>
          </div>

          {/* traffic gauge */}
          <div className="md:mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted">Traffic mirrored to the candidate</span>
              <span className="font-mono text-2xl text-trace tabular-nums">{traffic}%</span>
            </div>
            <div
              className="mt-2.5 grid grid-cols-10 gap-1"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={traffic}
              aria-label="Shadow traffic percent"
            >
              {Array.from({ length: 10 }, (_, i) => (
                <span
                  key={i}
                  className="h-2.5 rounded-sm transition-colors duration-500"
                  style={{
                    background:
                      i < traffic / 10 ? "var(--accent)" : "var(--line-strong)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div
              className="inline-flex rounded-md border border-[var(--line-strong)] p-0.5"
              role="group"
              aria-label="Promotion strategy"
            >
              {(Object.keys(STRATEGIES) as StrategyKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setStrategy(k)}
                  aria-pressed={strategy === k}
                  className={`rounded px-3.5 py-1.5 text-sm transition-colors ${
                    strategy === k
                      ? "bg-raise text-content"
                      : "text-muted hover:text-content"
                  }`}
                >
                  {STRATEGIES[k].label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setDegraded((d) => !d)}
              aria-pressed={degraded}
              className={`rounded-md border px-3.5 py-2 text-sm transition-colors ${
                degraded
                  ? "border-signal bg-[rgba(255,122,89,0.12)] text-signal"
                  : "border-[var(--line-strong)] text-content hover:border-signal hover:text-signal"
              }`}
            >
              {degraded ? "Restore the candidate" : "Degrade the candidate"}
            </button>
            {reduced && (
              <button
                type="button"
                onClick={advance}
                className="rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-sm text-content hover:border-trace"
              >
                Run one evaluation
              </button>
            )}
          </div>


          {/* the rules being applied */}
          <dl className="mt-8 lg:mt-auto pt-6 text-xs">
            {(Object.keys(STRATEGIES) as StrategyKey[]).map((k) => (
              <div
                key={k}
                className={`grid grid-cols-[104px_1fr] gap-3 py-2 border-t border-[var(--line)] transition-colors ${
                  strategy === k ? "text-content" : "text-dim"
                }`}
              >
                <dt className="font-semibold">{STRATEGIES[k].label}</dt>
                <dd className="font-mono">
                  {`promote at semantic ≥ ${STRATEGIES[k].semantic} and latency < ${STRATEGIES[k].latency}×`}
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[104px_1fr] gap-3 py-2 border-t border-[var(--line)] text-dim">
              <dt className="font-semibold">Always</dt>
              <dd className="font-mono">
                {`roll back to 0% if semantic < ${ROLLBACK_SEMANTIC_FLOOR.toFixed(2)} or divergence > 15%`}
              </dd>
            </div>
          </dl>
        </div>

        {/* right: the engine */}
        <div className="min-w-0 p-5 border-t lg:border-t-0 border-[var(--line)] bg-[rgba(7,11,20,0.35)]">
          <div className="text-sm font-semibold text-content">Promotion engine</div>
          <p className="mt-1 text-xs text-dim">
            One-hour rolling window, evaluated every five minutes. Here, every few seconds.
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-md overflow-hidden">
            {readouts.map((r) => (
              <div key={r.k} className="bg-panel px-3 py-2.5">
                <dt className="text-[11px] text-dim">{r.k}</dt>
                <dd
                  className={`font-mono text-base tabular-nums mt-0.5 ${
                    r.bad ? "text-signal" : "text-trace"
                  }`}
                >
                  {r.v}
                </dd>
                <dd className="text-[10.5px] text-dim mt-0.5">{r.note}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 text-[11px] text-dim">Decision audit log</div>
          <ul className="mt-2 space-y-2 min-h-[150px]" aria-live="off">
            {sim.log.map((l) => (
              <li key={l.id} className="log-in font-mono text-[11px] leading-snug">
                <span className={`${actionColor[l.action]} font-medium`}>
                  {l.action === "info" ? "event" : l.action}
                </span>{" "}
                <span className="text-muted">{l.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
