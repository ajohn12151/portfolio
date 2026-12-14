"use client";

import Image from "next/image";
import { useState } from "react";

/** A screenshot, or a looping muted video when `video` is set. */
export type Shot = { src: string; alt: string; caption: string; video?: string };

/** One large screenshot or clip with a row of dots to switch between them. */
export default function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  const shot = shots[i];

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-bg-2">
        {shot.video ? (
          <>
            <video
              key={shot.video}
              src={shot.video}
              poster={shot.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={shot.alt}
              className="h-full w-full animate-[fade-up_0.4s_ease-out] object-cover object-top"
            />
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[0.65rem] text-white backdrop-blur">
              <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> DEMO
            </span>
          </>
        ) : (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 600px, 92vw"
            className="animate-[fade-up_0.4s_ease-out] object-cover object-top"
          />
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-ink-faint">{shot.caption}</span>
        {shots.length > 1 && (
          <span className="flex gap-1.5">
            {shots.map((s, j) => (
              <button
                key={s.video ?? s.src}
                type="button"
                onClick={() => setI(j)}
                aria-label={`Show: ${s.caption}`}
                aria-pressed={i === j}
                className={`h-1.5 rounded-full transition-all ${
                  i === j ? "w-6 bg-accent" : "w-1.5 bg-border-strong hover:bg-ink-faint"
                }`}
              />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
