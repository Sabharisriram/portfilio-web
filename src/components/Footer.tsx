import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between flex-wrap gap-3">
        <span className="text-sm text-muted">
          {footer.name} <span className="text-dim">· {footer.role}</span>
        </span>
        <span className="font-mono text-[11px] text-dim">
          © {new Date().getFullYear()} · built with Next.js, deployed on Vercel
        </span>
      </div>
    </footer>
  );
}
