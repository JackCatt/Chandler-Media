"use client";

import Image from "next/image";
import { useState } from "react";

/*
  Click-to-play YouTube film. Only the poster image loads with the page;
  YouTube's player (and its cookies) loads once someone presses play.
*/
export default function VideoPlayer({
  youtubeId,
  start = 0,
  title,
  poster,
  sizes = "(min-width: 1200px) 1100px, 100vw",
  preload = false,
  viewfinder = false,
  label,
  className = "",
}: {
  youtubeId?: string;
  start?: number;
  title: string;
  poster?: string;
  sizes?: string;
  preload?: boolean;
  viewfinder?: boolean;
  label?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const remote = poster?.startsWith("http");

  return (
    <div
      className={`group/video relative aspect-video overflow-hidden rounded-[16px] md:rounded-[24px] bg-dark-raised ${className}`}
    >
      {playing && youtubeId ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&start=${start}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          {poster && (
            <Image
              src={poster}
              alt=""
              fill
              sizes={sizes}
              preload={preload}
              unoptimized={remote}
              className="object-cover transition-transform duration-700 ease-out group-hover/video:scale-[1.03]"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-dark/20"
            aria-hidden="true"
          />

          {viewfinder && <Viewfinder />}

          {label && (
            <p
              className="absolute left-5 top-4 md:left-7 md:top-6 flex items-center gap-2 font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-text-on-dark/85"
              aria-hidden="true"
            >
              <span className="rec-dot inline-block h-2 w-2 rounded-full bg-accent" />
              {label}
            </p>
          )}

          {youtubeId ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-text-on-dark"
              aria-label={`Play film: ${title}`}
            >
              <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-accent-strong text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover/video:scale-110">
                <svg width="20" height="22" viewBox="0 0 16 18" aria-hidden="true" className="ml-1">
                  <path d="M15 9L1 17V1L15 9Z" fill="currentColor" />
                </svg>
              </span>
            </button>
          ) : (
            <p className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full bg-dark/80 px-4 py-2 font-mono text-[11px] tracking-[0.18em] uppercase text-text-on-dark backdrop-blur-sm">
                Film coming soon
              </span>
            </p>
          )}
        </>
      )}
    </div>
  );
}

/* Camera viewfinder corner marks. */
function Viewfinder() {
  const corner = "absolute h-6 w-6 md:h-9 md:w-9 border-text-on-dark/70";
  return (
    <div className="pointer-events-none absolute inset-3 md:inset-5" aria-hidden="true">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
    </div>
  );
}
