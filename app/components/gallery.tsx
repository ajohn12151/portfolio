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
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-2">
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
              className="h-full w-full object-cover object-top"
            />
          </>
        ) : (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1240px) 900px, 92vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3">
        <span className="text-sm text-mute">{shot.caption}</span>
        {shots.length > 1 && (
          <span className="flex shrink-0 gap-1">
            {shots.map((s, j) => (
              <button
                key={s.video ?? s.src}
                type="button"
                onClick={() => setI(j)}
                aria-label={`Show: ${s.caption}`}
                aria-pressed={i === j}
                className="group flex h-11 w-7 items-center justify-center"
              >
                <span
                  className={`block h-[3px] w-full transition-colors ${
                    i === j ? "bg-red" : "bg-rule group-hover:bg-mute"
                  }`}
                />
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
