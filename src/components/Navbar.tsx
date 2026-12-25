"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, hero } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[rgba(7,11,20,0.82)] backdrop-blur-md border-b border-[var(--line)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold text-content tracking-tight">
          Sabhari Sriram
        </a>

        <div className="flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`hidden md:inline text-sm transition-colors hover:text-content ${
                active === l.href ? "text-content" : "text-muted"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="hidden sm:inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-content"
            aria-label="Open command palette"
          >
            Jump to <kbd>Ctrl K</kbd>
          </button>
          <a
            href={hero.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[var(--line-strong)] px-4 py-1.5 text-sm text-content transition-colors hover:border-signal hover:text-signal"
          >
            Resume
          </a>
        </div>
      </nav>
      <div
        ref={bar}
        className="scroll-progress absolute bottom-[-1px] left-0 h-px w-full bg-trace"
        aria-hidden="true"
      />
    </header>
  );
}
