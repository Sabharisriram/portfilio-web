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
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-[rgba(245,246,248,0.88)] backdrop-blur-md border-rule"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="doc h-16 flex items-center justify-between">
        <a href="#" className="display-2 text-[1.05rem] text-fg">
          Sabhari Sriram
        </a>

        <div className="flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`hidden md:inline text-sm transition-colors hover:text-fg ${
                active === l.href
                  ? "text-fg font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
                  : "text-body"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="hidden lg:inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-fg"
          >
            Jump to <kbd>Ctrl K</kbd>
          </button>
          <a
            href={hero.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid !py-1.5 !px-3.5"
          >
            Resume
          </a>
        </div>
      </nav>
      <div
        ref={bar}
        className="scroll-progress absolute bottom-[-1px] left-0 h-[2px] w-full bg-accent"
        aria-hidden="true"
      />
    </header>
  );
}
