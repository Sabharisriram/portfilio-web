import { stack } from "@/data/content";

/** Stack table: what I use, and what I've actually used it for. */
export default function Skills() {
  return (
    <div className="mt-20">
      <h3 className="text-sm font-semibold text-content">What I work with</h3>
      <div className="mt-4 border-t border-[var(--line-strong)]">
        {stack.map((row) => (
          <div
            key={row.area}
            className="grid md:grid-cols-[200px_1fr_1fr] gap-2 md:gap-10 py-6 border-b border-[var(--line)]"
          >
            <div className="font-semibold text-content">{row.area}</div>
            <div className="font-mono text-sm text-trace leading-relaxed">
              {row.tools}
            </div>
            <div className="text-sm text-muted leading-relaxed">
              {row.usedFor}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
