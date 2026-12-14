"use client";

import { useEffect, useState } from "react";

/** Types out each phrase, pauses, deletes it, and moves to the next one. */
export default function RoleCycler({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = phrases[i];
    let delay = deleting ? 28 : 55;
    if (!deleting && text === full) delay = 2200;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((i + 1) % phrases.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases]);

  return (
    <span className="text-gradient caret pr-1" aria-live="off">
      {text}
      <span className="sr-only">{phrases.join(", ")}</span>
    </span>
  );
}
