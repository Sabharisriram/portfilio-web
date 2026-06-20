"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { hero } from "@/data/content";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] as const },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16"
    >
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 100%)",
        }}
      />

      {/* Amber radial glow */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "-160px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "720px",
          height: "520px",
          background:
            "radial-gradient(ellipse at center, rgba(245,158,11,0.07) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Badge */}
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-500 text-[13px] font-medium tracking-wide mb-6">
          <motion.span
            animate={{ opacity: [1, 0.4, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-amber-500"
          />
          {hero.badge}
        </motion.div>

        {/* Name */}
        <motion.p
          {...fadeUp(0.08)}
          className="font-mono text-[clamp(1.1rem,2.2vw,1.5rem)] font-bold tracking-[0.12em] uppercase text-amber-500 mb-6"
        >
          {hero.name}
        </motion.p>

        {/* Title */}
        <motion.h1
          {...fadeUp(0.18)}
          className="text-[clamp(2.1rem,5.5vw,3.75rem)] font-bold leading-[1.13] tracking-[-0.03em] text-content mb-5"
        >
          {hero.titleLine1}
          <br />
          <span className="text-amber-500">{hero.titleAccent}</span>{" "}
          {hero.titleLine2}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          {...fadeUp(0.28)}
          className="text-[clamp(1rem,2vw,1.125rem)] text-muted leading-[1.75] max-w-xl mx-auto mb-9"
        >
          {hero.subtext}
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.38)} className="flex items-center justify-center gap-3 flex-wrap mb-12">
          <a
            href={hero.ctas.primary.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-amber-500 text-surface text-sm font-semibold border border-amber-500 hover:bg-amber-400 hover:border-amber-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.3)]"
          >
            {hero.ctas.primary.label}
          </a>
          <a
            href={hero.ctas.ghost.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-transparent text-content text-sm font-medium border border-white/[0.07] hover:border-amber-500 hover:text-amber-500 transition-all duration-200 hover:-translate-y-0.5"
          >
            {hero.ctas.ghost.label}
          </a>
          <a
            href={hero.resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-transparent text-content text-sm font-medium border border-white/[0.07] hover:border-amber-500 hover:text-amber-500 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={15} />
            Resume
          </a>
        </motion.div>

        {/* Tech strip */}
        <motion.div
          {...fadeUp(0.46)}
          className="flex items-center justify-center flex-wrap gap-2 text-[13px] text-dim font-mono"
        >
          {hero.techStrip.map((tech, i) => (
            <span key={tech} className="flex items-center gap-2">
              {tech}
              {i < hero.techStrip.length - 1 && (
                <span className="text-amber-500/50">·</span>
              )}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-dim"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-dim" />
        </motion.div>
      </motion.div>
    </section>
  );
}
