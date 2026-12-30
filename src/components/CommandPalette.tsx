"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contact, hero, navLinks, projects } from "@/data/content";

type Command = {
  id: string;
  group: string;
  label: string;
  run: () => void | Promise<void>;
};

const go = (hash: string) => {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
};

const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export default function CommandPalette() {
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const commands = useMemo<Command[]>(() => {
    const email = contact.links.find((l) => l.type === "email");
    const github = contact.links.find((l) => l.type === "github");
    const linkedin = contact.links.find((l) => l.type === "linkedin");
    return [
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: "Projects",
        label: p.name,
        run: () => go(`#${p.slug}`),
      })),
      ...navLinks.map((l) => ({
        id: `s-${l.href}`,
        group: "Sections",
        label: l.label,
        run: () => go(l.href),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        run: async () => {
          const address = email?.href.replace("mailto:", "") ?? "";
          try {
            await navigator.clipboard.writeText(address);
            setNote("Email address copied");
          } catch {
            setNote(address);
          }
        },
      },
      { id: "resume", group: "Actions", label: "Open resume", run: () => open(hero.resumeUrl) },
      { id: "github", group: "Actions", label: "Open GitHub", run: () => github && open(github.href) },
      { id: "linkedin", group: "Actions", label: "Open LinkedIn", run: () => linkedin && open(linkedin.href) },
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  const show = () => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setIndex(0);
    setNote("");
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    lastFocus.current?.focus();
  };

  // global shortcut, plus an event the navbar button dispatches
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            lastFocus.current = document.activeElement as HTMLElement | null;
            setQuery("");
            setIndex(0);
            setNote("");
          }
          return !o;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", show);
    };
  }, []);

  useEffect(() => {
    if (isOpen) input.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const runAt = async (i: number) => {
    const cmd = results[i];
    if (!cmd) return;
    await cmd.run();
    if (cmd.id === "copy-email") {
      setTimeout(hide, 900);
    } else {
      hide();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      hide();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      void runAt(index);
    } else if (e.key === "Tab") {
      // keep focus inside the dialog
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[14vh] bg-[rgba(11,16,32,0.45)] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) hide();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="w-full max-w-lg rounded-lg overflow-hidden bg-sheet border border-rule-strong shadow-[0_30px_70px_-20px_rgba(11,16,32,0.45)]"
      >
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          placeholder="Jump to a project or run an action"
          aria-label="Search commands"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
          className="w-full bg-transparent px-5 py-4 text-base text-content placeholder:text-dim outline-none border-b border-[var(--line)]"
        />
        <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-5 py-3 text-sm text-muted">
              Nothing matches. Try a project name, or &quot;email&quot;.
            </li>
          )}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {header && (
                  <div className="px-5 pt-3 pb-1 text-xs text-dim">{header}</div>
                )}
                <div
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === index}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => void runAt(i)}
                  className={`mx-2 cursor-pointer rounded-md px-3 py-2 text-sm ${
                    i === index ? "bg-raise text-content" : "text-muted"
                  }`}
                >
                  {c.label}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-[var(--line)] text-xs text-dim">
          <span aria-live="polite">{note}</span>
          <span className="flex items-center gap-2">
            <kbd>↑</kbd>
            <kbd>↓</kbd> move <kbd>Enter</kbd> run <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
