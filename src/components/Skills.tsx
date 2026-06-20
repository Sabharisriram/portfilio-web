"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function Skills() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-48px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-amber-500 mb-8"
        >
          Tech Stack
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-48px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillGroups.map((group) => (
            <motion.div key={group.label} variants={item}>
              <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-dim mb-3">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2.5 py-1 rounded text-[12px] font-mono text-amber-500 bg-surface-3 border border-white/[0.07] hover:border-amber-500/40 hover:bg-amber-500/[0.06] transition-all duration-150 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
