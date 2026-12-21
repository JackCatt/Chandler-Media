"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { type CaseStudySummary, posterFor } from "@/lib/case-study-shared";

/*
  A big picture tile for the work grid: title top-left, client pill
  bottom-right. If the case study has a previewClip, it plays silently while
  the tile is hovered or focused (never for reduced-motion users).
*/
export default function WorkTile({
  study,
  className = "",
  sizes = "(min-width: 768px) 60vw, 100vw",
}: {
  study: CaseStudySummary;
  className?: string;
  sizes?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const poster = posterFor(study);
  const id = `tile-${study.slug}`;

  const play = () => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    /* The title is the link; its ::after stretches over the whole tile. */
    <div
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      className={`group relative isolate block min-h-[340px] overflow-hidden rounded-[20px] bg-dark-raised text-text-on-dark has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-dark md:rounded-[24px] ${className}`}
    >
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          unoptimized={poster.startsWith("http")}
          className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      )}
      {study.previewClip && (
        <video
          ref={video}
          src={study.previewClip}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100"
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(23,22,27,0.75)_0%,rgba(23,22,27,0.1)_45%,rgba(23,22,27,0.35)_100%)]"
        aria-hidden="true"
      />

      <div className="flex h-full flex-col justify-between gap-10 p-5 md:p-7">
        <h3 className="display max-w-[18ch] text-[1.4rem] md:text-[1.85rem]">
          <Link
            href={`/case-studies/${study.slug}`}
            aria-describedby={`${id}-client`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {study.title}
          </Link>
          <span id={`${id}-client`} className="sr-only">Client: {study.client}</span>
        </h3>
        <div className="flex items-end justify-between gap-4" aria-hidden="true">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream bg-accent-strong transition-transform duration-300 group-hover:scale-110">
            <svg width="11" height="12" viewBox="0 0 16 18" className="ml-0.5">
              <path d="M15 9L1 17V1L15 9Z" fill="#fff" />
            </svg>
          </span>
          <span className="rounded-full border-2 border-dark bg-cream px-3.5 py-1.5 text-[13px] font-semibold text-foreground shadow-[3px_3px_0_#17161B]">
            {study.client}
          </span>
        </div>
      </div>
    </div>
  );
}
