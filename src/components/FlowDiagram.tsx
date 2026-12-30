import type { Diagram, DiagramNode } from "@/data/content";

const NODE_H = 50;

type Props = {
  diagram: Diagram;
  /** unique per instance, used for SVG marker ids */
  uid: string;
  label: string;
  /** edge ids that should carry moving request dots */
  dots?: string[];
  /** per-edge opacity override, keyed by edge id */
  edgeOpacity?: Record<string, number>;
};

function edgePath(a: DiagramNode, b: DiagramNode, w: number): {
  d: string;
  mid: [number, number];
  vertical: boolean;
} {
  const ax = a.x + w / 2;
  const ay = a.y + NODE_H / 2;
  const bx = b.x + w / 2;
  const by = b.y + NODE_H / 2;
  const dx = bx - ax;
  const dy = by - ay;

  // same column: straight vertical run
  if (Math.abs(dx) < 1) {
    const y1 = dy > 0 ? a.y + NODE_H : a.y;
    const y2 = dy > 0 ? b.y - 5 : b.y + NODE_H + 5;
    return {
      d: `M ${ax} ${y1} L ${bx} ${y2}`,
      mid: [ax, (y1 + y2) / 2],
      vertical: true,
    };
  }

  // otherwise leave from the side facing the target and S-curve into it
  const x1 = dx > 0 ? a.x + w : a.x;
  const x2 = dx > 0 ? b.x - 5 : b.x + w + 5;
  const mx = (x1 + x2) / 2;
  const straight = Math.abs(dy) < 1;
  return {
    d: straight
      ? `M ${x1} ${ay} L ${x2} ${by}`
      : `M ${x1} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${x2} ${by}`,
    mid: [mx, (ay + by) / 2],
    // a curved edge is steep at its midpoint, so its label sits beside it
    vertical: !straight,
  };
}

export default function FlowDiagram({
  diagram,
  uid,
  label,
  dots = [],
  edgeOpacity = {},
}: Props) {
  const w = diagram.nodeW ?? 170;
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox={`0 0 ${diagram.width} ${diagram.height}`}
      className="w-full h-auto"
      role="img"
      aria-label={label}
    >
      <defs>
        <marker
          id={`${uid}-arrow`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0.5 L7 4 L0 7.5 z" fill="var(--accent)" />
        </marker>
        <marker
          id={`${uid}-arrow-async`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0.5 L7 4 L0 7.5 z" fill="var(--soft)" />
        </marker>
      </defs>

      {/* edges */}
      {diagram.edges.map((e, i) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const { d, mid, vertical } = edgePath(a, b, w);
        const id = e.id ?? `${e.from}-${e.to}`;
        const opacity = edgeOpacity[id] ?? 1;
        return (
          <g key={`${id}-${i}`} style={{ opacity, transition: "opacity 600ms ease" }}>
            <path
              d={d}
              fill="none"
              stroke={e.async ? "var(--soft)" : "var(--accent)"}
              strokeOpacity={e.async ? 0.9 : 0.9}
              strokeWidth="1.4"
              className={e.async ? "flow-edge-async" : "flow-edge"}
              markerEnd={`url(#${uid}-arrow${e.async ? "-async" : ""})`}
            />
            {dots.includes(id) &&
              [0, 0.5].map((offset) => (
                <circle
                  key={offset}
                  r="3"
                  fill={e.async ? "var(--fg)" : "var(--accent)"}
                >
                  <animateMotion
                    dur="1.6s"
                    begin={`${offset * 1.6}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              ))}
            {e.label && (
              <text
                x={vertical ? mid[0] + 10 : mid[0]}
                y={vertical ? mid[1] + 4 : mid[1] - 9}
                textAnchor={vertical ? "start" : "middle"}
                fontSize="10.5"
                fill="var(--soft)"
                className="font-mono"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {/* nodes */}
      {diagram.nodes.map((n) => {
        const core = n.tone === "core";
        const ext = n.tone === "ext";
        return (
          <g key={n.id}>
            <rect
              x={n.x}
              y={n.y}
              width={w}
              height={NODE_H}
              rx="8"
              fill={core ? "var(--accent-soft)" : "var(--sheet)"}
              stroke={core ? "var(--accent)" : "var(--line-strong)"}
              strokeOpacity={core ? 0.75 : 1}
              strokeWidth="1"
              strokeDasharray={ext ? "4 3" : undefined}
            />
            <text
              x={n.x + 12}
              y={n.y + (n.sub ? 21 : 30)}
              fontSize="13"
              fontWeight="600"
              fill="var(--fg)"
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x + 12} y={n.y + 37} fontSize="10.5" fill="var(--soft)">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function DiagramLegend() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-soft">
      <span className="inline-flex items-center gap-2">
        <span className="inline-block w-6 border-t-2 border-dashed border-trace" />
        request path
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="inline-block w-6 border-t-2 border-dotted border-muted" />
        background work
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="inline-block h-3 w-5 rounded-sm border border-accent bg-tint" />
        the core of what I built
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="inline-block h-3 w-5 rounded-sm border border-dashed border-rule-strong bg-sheet" />
        external service
      </span>
    </div>
  );
}
