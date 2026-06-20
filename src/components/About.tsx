"use client";

import { motion } from "framer-motion";
import { about } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const } },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-surface-2 scroll-mt-20"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-48px" }}
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-amber-500 mb-4"
        >
          About
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-48px" }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.03em] leading-[1.15] text-content mb-6">
              {about.headingLine1}
              <br />
              {about.headingLine2}{" "}
              <span className="text-amber-500">{about.headingAccent}</span>
            </h2>

            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] text-muted leading-[1.8] mb-4 last:mb-0">
                {p}
              </p>
            ))}

            <a
              href={about.cta.href}
              className="inline-flex items-center gap-2 mt-7 px-5 py-2.5 rounded-md bg-amber-500 text-surface text-sm font-semibold border border-amber-500 hover:bg-amber-400 hover:border-amber-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.3)]"
            >
              {about.cta.label}
            </a>
          </motion.div>

          {/* Right — decorative stat cards */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-48px" }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-3 pt-1"
          >
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-lg bg-card border border-white/[0.07] hover:border-amber-500/30 transition-colors duration-200"
              >
                <div className="font-mono text-xl font-semibold text-amber-500 mb-1">
                  {stat.value}
                </div>
                <div className="text-[13px] font-medium text-content mb-0.5">{stat.label}</div>
                <div className="text-[11px] text-dim">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
