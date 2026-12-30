import { stack } from "@/data/content";

/** Stack table: what I use, and what I've actually used it for. */
export default function Skills() {
  return (
    <div className="mt-20">
      <h3 className="display-2 text-[1.7rem] text-fg">What I work with</h3>
      <div className="mt-6 border-t border-fg">
        <div className="hidden md:grid grid-cols-[190px_1fr_1fr] gap-10 py-3 border-b border-rule-strong">
          <span className="note">Area</span>
          <span className="note">Tools</span>
          <span className="note">Used for</span>
        </div>
        {stack.map((row) => (
          <div
            key={row.area}
            className="grid md:grid-cols-[190px_1fr_1fr] gap-2 md:gap-10 py-5 border-b border-rule"
          >
            <div className="font-bold text-fg">{row.area}</div>
            <div className="font-mono text-[0.84rem] text-accent leading-relaxed">
              {row.tools}
            </div>
            <div className="text-[0.95rem] text-body leading-relaxed">
              {row.usedFor}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
