"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className={`group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-mono text-sm text-ink-soft transition-colors hover:border-accent/50 hover:text-ink ${className}`}
      aria-label={copied ? "Email copied" : `Copy email address ${email}`}
    >
      {copied ? <FiCheck className="text-ok" size={15} /> : <FiCopy size={15} />}
      <span>{copied ? "Copied to clipboard" : email}</span>
    </button>
  );
}
