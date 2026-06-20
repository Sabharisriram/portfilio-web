import { footer } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-6 bg-surface"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between flex-wrap gap-3">
        <span className="text-[13px] text-dim">
          © {year} {footer.name}
        </span>
        <span className="font-mono text-[12px] text-dim">{footer.role}</span>
      </div>
    </footer>
  );
}
