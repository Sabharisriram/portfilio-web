"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
import { projects } from "@/data/content";

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 bg-surface-2 scroll-mt-20"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-amber-500 mb-3"
        >
          Projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.55, delay: 0.07, ease: [0.4, 0, 0.2, 1] }}
          className="text-[clamp(2rem,4vw,2.9rem)] font-bold tracking-[-0.03em] leading-[1.15] text-content mb-12"
        >
          Things I&apos;ve{" "}
          <span className="text-amber-500">built.</span>
        </motion.h2>

        <div className="flex flex-col gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-48px" }}
              transition={{ delay: i * 0.1 }}
              className="group relative grid sm:grid-cols-[56px_1fr] gap-5 p-7 rounded-xl bg-card border border-white/[0.07] hover:border-amber-500/35 hover:bg-card-hover transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
            >
              {/* Top amber line on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-xl bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250" />

              {/* Number */}
              <span className="font-mono text-[13px] font-medium text-dim group-hover:text-amber-500 transition-colors duration-200 pt-0.5 hidden sm:block">
                {project.number}
              </span>

              {/* Body */}
              <div className="flex flex-col gap-3.5">
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-amber-500 mb-2">
                      {project.tagline}
                    </p>
                    <h3 className="text-[clamp(1rem,2vw,1.2rem)] font-semibold text-content leading-[1.35] tracking-[-0.01em]">
                      {project.title}
                    </h3>
                  </div>

                  {/* Icon links */}
                  <div className="flex items-center gap-2 flex-shrink-0 pt-1">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="flex items-center justify-center w-8 h-8 rounded-md border border-white/[0.07] text-muted hover:text-amber-500 hover:border-amber-500 hover:bg-amber-500/10 transition-all duration-150"
                      >
                        <GithubIcon size={15} />
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live demo"
                        className="flex items-center justify-center w-8 h-8 rounded-md border border-white/[0.07] text-muted hover:text-amber-500 hover:border-amber-500 hover:bg-amber-500/10 transition-all duration-150"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-[14px] text-muted leading-[1.75]">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-2.5 py-0.5 rounded text-[11.5px] font-mono text-muted bg-surface-2 border border-white/[0.06] hover:text-amber-500 hover:border-amber-500/30 hover:bg-amber-500/[0.05] transition-all duration-150 cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
