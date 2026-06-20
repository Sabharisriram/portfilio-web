"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { contact } from "@/data/content";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const iconMap = {
  email: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
} as const;

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-surface scroll-mt-20"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-xl mx-auto text-center"
        >
          <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-amber-500 mb-4">
            Contact
          </p>
          <h2 className="text-[clamp(2rem,4vw,2.9rem)] font-bold tracking-[-0.03em] leading-[1.15] text-content mb-4">
            {contact.headingLine1}
            <br />
            {contact.headingLine2}{" "}
            <span className="text-amber-500">{contact.headingAccent}</span>
          </h2>
          <p className="text-[15px] text-muted leading-[1.75] mb-10">
            {contact.subtext}
          </p>

          <div className="flex items-center justify-center flex-wrap gap-3">
            {contact.links.map((link) => {
              const Icon = iconMap[link.type];
              const isPrimary = link.type === "email";
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.type !== "email" ? "_blank" : undefined}
                  rel={link.type !== "email" ? "noopener noreferrer" : undefined}
                  className={
                    isPrimary
                      ? "inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-amber-500 text-surface text-sm font-semibold border border-amber-500 hover:bg-amber-400 hover:border-amber-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.3)]"
                      : "inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-transparent text-content text-sm font-medium border border-white/[0.07] hover:border-amber-500 hover:text-amber-500 transition-all duration-200 hover:-translate-y-0.5"
                  }
                >
                  <Icon size={16} />
                  {link.label}
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
