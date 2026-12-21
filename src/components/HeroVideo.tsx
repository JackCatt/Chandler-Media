"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
  The moving background behind the homepage headline.
  - With a clip: a silent loop that starts by itself, with a pause button.
  - Without one: the poster still with a slow push-in, so the hero still moves.
  People who prefer reduced motion get a still frame either way.
*/
export default function HeroVideo({ src, poster }: { src?: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.current?.pause();
      setPaused(true); // eslint-disable-line react-hooks/set-state-in-effect -- sync with a browser setting
    }
  }, []);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    const v = video.current;
    if (v) {
      if (next) v.pause();
      else v.play().catch(() => setPaused(true));
    }
  };

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {src ? (
          <video
            ref={video}
            className="h-full w-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <Image
            src={poster}
            alt=""
            fill
            preload
            sizes="100vw"
            className="kenburns object-cover"
            data-paused={paused}
          />
        )}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream/70 bg-dark/40 text-cream backdrop-blur-sm hover:bg-dark/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream md:right-6 md:top-6"
      >
        <span className="sr-only">Pause background video</span>
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
          {paused ? (
            <path d="M11 7L1 13V1L11 7Z" fill="currentColor" />
          ) : (
            <path d="M1 1h3v12H1zM8 1h3v12H8z" fill="currentColor" />
          )}
        </svg>
      </button>
    </>
  );
}
