"use client";

import Image from "next/image";
import { useState } from "react";

export type Shot = { src: string; alt: string; caption: string };

/** One large screenshot with a row of thumbnails to switch between them. */
export default function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  const shot = shots[i];

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-bg-2">
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          fill
          sizes="(min-width: 1024px) 600px, 92vw"
          className="animate-[fade-up_0.4s_ease-out] object-cover object-top"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-ink-faint">{shot.caption}</span>
        <span className="flex gap-1.5">
          {shots.map((s, j) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setI(j)}
              aria-label={`Show screenshot: ${s.caption}`}
              aria-pressed={i === j}
              className={`h-1.5 rounded-full transition-all ${
                i === j ? "w-6 bg-accent" : "w-1.5 bg-border-strong hover:bg-ink-faint"
              }`}
            />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
