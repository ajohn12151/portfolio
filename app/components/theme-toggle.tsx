"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsLight(document.documentElement.getAttribute("data-theme") === "light");
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  function toggle() {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.setAttribute("data-theme", next ? "light" : "dark");
    localStorage.setItem("theme", next ? "light" : "dark");
  }

  return (
    <button
      onClick={toggle}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-ink-soft transition-colors hover:text-accent"
    >
      {isLight ? <FiMoon size={14} /> : <FiSun size={14} />}
    </button>
  );
}
