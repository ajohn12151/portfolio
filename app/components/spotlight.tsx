"use client";

import { useRef } from "react";

/** A panel whose border and background glow follow the cursor. */
export default function Spotlight({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`spotlight rounded-3xl border border-border bg-panel transition-colors duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
