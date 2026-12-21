"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
  A framed, click-to-play YouTube film. Only the poster loads with the page;
  YouTube's player (and its cookies) loads once someone presses play.

  Optional `loop`: a short silent MP4 that plays behind the play button until
  the film is started. It never autoplays for people who prefer reduced motion,
  and has its own pause button.
*/
export default function VideoPlayer({
  youtubeId,
  start = 0,
  title,
  poster,
  loop,
  sizes = "(min-width: 1200px) 1200px, 100vw",
  preload = false,
  cta = "Play film",
  meta,
  aspect = "aspect-video",
  className = "",
}: {
  youtubeId?: string;
  start?: number;
  title: string;
  poster?: string;
  loop?: string;
  sizes?: string;
  preload?: boolean;
  cta?: string;
  meta?: React.ReactNode;
  /** Tailwind aspect class for the poster; the player itself is always 16:9. */
  aspect?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [loopPaused, setLoopPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const remote = poster?.startsWith("http");

  useEffect(() => {
    if (!loop || !video.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoopPaused(true); // eslint-disable-line react-hooks/set-state-in-effect -- follows a browser setting
    } else {
      video.current.play().catch(() => setLoopPaused(true));
    }
  }, [loop]);

  const toggleLoop = () => {
    const v = video.current;
    if (!v) return;
    if (loopPaused) v.play().catch(() => {});
    else v.pause();
    setLoopPaused(!loopPaused);
  };

  return (
    <div className={`rounded-[14px] border border-line-strong bg-surface p-1.5 ${className}`}>
      <div className={`group/video relative overflow-hidden rounded-[9px] bg-bg ${playing ? "aspect-video" : aspect}`}>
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
                className="object-cover object-[center_30%] transition-transform duration-1000 ease-out group-hover/video:scale-[1.02]"
              />
            )}
            {loop && (
              <video
                ref={video}
                src={loop}
                poster={poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,13,0.75),transparent_55%)]"
              aria-hidden="true"
            />

            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 md:inset-x-6 md:bottom-5">
              {youtubeId ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`${cta}: ${title}`}
                  className="flex items-center gap-3 rounded-full text-[14px] font-medium text-text after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-cream"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover/video:bg-white/20">
                    <svg width="12" height="13" viewBox="0 0 16 18" aria-hidden="true" className="ml-0.5">
                      <path d="M15 9L1 17V1L15 9Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span aria-hidden="true">{cta}</span>
                </button>
              ) : (
                <span className="mono-label rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 text-text backdrop-blur-sm">
                  Film coming soon
                </span>
              )}
              {meta && <span className="mono-label hidden text-right sm:block">{meta}</span>}
            </div>

            {loop && (
              <button
                type="button"
                onClick={toggleLoop}
                aria-pressed={loopPaused}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-bg/60 text-text backdrop-blur-md hover:bg-bg/80 focus-visible:outline-2 focus-visible:outline-cream"
              >
                <span className="sr-only">Pause background video</span>
                <svg width="10" height="12" viewBox="0 0 12 14" aria-hidden="true">
                  {loopPaused ? (
                    <path d="M11 7L1 13V1L11 7Z" fill="currentColor" />
                  ) : (
                    <path d="M1 1h3v12H1zM8 1h3v12H8z" fill="currentColor" />
                  )}
                </svg>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
