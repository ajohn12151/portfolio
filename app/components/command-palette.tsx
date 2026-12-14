"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiArrowUpRight, FiCommand, FiCornerDownLeft, FiHash, FiSearch } from "react-icons/fi";

export type Command = {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Links" | "Actions";
  href?: string;
  action?: "copy-email" | "toggle-theme";
  external?: boolean;
  keywords?: string;
};

/** ⌘K / Ctrl+K palette: jump to a section, open a demo, copy the email. */
export default function CommandPalette({
  commands,
  email,
}: {
  commands: Command[];
  email: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(s)
    );
  }, [q, commands]);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setSel(0);
  }, []);

  const run = useCallback(
    async (c: Command) => {
      close();
      if (c.action === "copy-email") {
        try {
          await navigator.clipboard.writeText(email);
          setToast("Email copied");
        } catch {
          window.location.href = `mailto:${email}`;
        }
        setTimeout(() => setToast(""), 1800);
        return;
      }
      if (c.action === "toggle-theme") {
        const light = document.documentElement.getAttribute("data-theme") === "light";
        document.documentElement.setAttribute("data-theme", light ? "dark" : "light");
        localStorage.setItem("theme", light ? "dark" : "light");
        window.dispatchEvent(new Event("themechange"));
        return;
      }
      if (c.href) {
        if (c.external) window.open(c.href, "_blank", "noopener,noreferrer");
        else window.location.hash = c.href.replace(/^#/, "");
      }
    },
    [close, email]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 10);
  }, [open]);

  useEffect(() => {
    list.current
      ?.querySelector<HTMLElement>(`[data-idx="${sel}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  return (
    <>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-border bg-panel px-4 py-2 font-mono text-xs text-ink shadow-xl"
        >
          {toast}
        </div>
      )}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-panel shadow-2xl animate-[fade-up_0.2s_ease-out]"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <FiSearch className="text-ink-faint" size={16} />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSel((s) => Math.min(results.length - 1, s + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSel((s) => Math.max(0, s - 1));
                  } else if (e.key === "Enter" && results[sel]) {
                    e.preventDefault();
                    run(results[sel]);
                  }
                }}
                placeholder="Jump to a section, project or link…"
                className="h-13 w-full bg-transparent py-4 text-[0.95rem] text-ink outline-none placeholder:text-ink-faint focus-visible:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[0.65rem] text-ink-faint">
                ESC
              </kbd>
            </div>
            <div ref={list} className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-ink-faint">Nothing matches “{q}”.</p>
              )}
              {results.map((c, idx) => {
                const header = idx === 0 || results[idx - 1].group !== c.group ? c.group : null;
                return (
                  <div key={c.id}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[0.65rem] tracking-[0.15em] text-ink-faint uppercase">
                        {header}
                      </p>
                    )}
                    <button
                      type="button"
                      data-idx={idx}
                      onMouseMove={() => setSel(idx)}
                      onClick={() => run(c)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                        sel === idx ? "bg-panel-2 text-ink" : "text-ink-soft"
                      }`}
                    >
                      {c.external ? (
                        <FiArrowUpRight size={14} className="text-accent" />
                      ) : c.action ? (
                        <FiCommand size={14} className="text-accent" />
                      ) : (
                        <FiHash size={14} className="text-accent" />
                      )}
                      <span className="flex-1">{c.label}</span>
                      {sel === idx && <FiCornerDownLeft size={13} className="text-ink-faint" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function PaletteHint({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-palette"))}
      className={`items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[0.7rem] text-ink-faint transition-colors hover:border-accent/40 hover:text-ink ${className}`}
      aria-label="Open command menu"
    >
      <FiSearch size={11} />
      ⌘K
    
    </button>
  );
}
