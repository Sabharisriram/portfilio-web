import { contact } from "@/data/content";
import { Code2, Mail } from "lucide-react";

function GithubIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 border-t border-[var(--line)] relative overflow-hidden"
    >
      <div
        className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 h-[420px] w-[720px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,122,89,0.08) 0%, transparent 65%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl sm:text-7xl font-extrabold tracking-[-0.035em] text-content max-w-4xl leading-[1.0]">
          {contact.heading}
        </h2>
        <p className="mt-6 text-lg text-muted leading-relaxed max-w-xl">
          {contact.subtext}
        </p>

        <ul className="mt-12 space-y-4">
          {contact.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.type === "email" ? undefined : "_blank"}
                rel={l.type === "email" ? undefined : "noopener noreferrer"}
                className="group inline-flex items-center gap-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--line-strong)] text-muted transition-colors group-hover:border-signal group-hover:text-signal">
                  {l.type === "email" && <Mail size={17} strokeWidth={1.8} />}
                  {l.type === "github" && <GithubIcon />}
                  {l.type === "linkedin" && <LinkedinIcon />}
                  {l.type === "leetcode" && <Code2 size={17} strokeWidth={1.8} />}
                </span>
                <span className="link-under font-mono text-sm sm:text-base text-content">
                  {l.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
