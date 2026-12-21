"use client";

import { useState } from "react";

const items = [
  "Hero film",
  "Social cut-downs",
  "Sales snippets",
  "Stills & pull quotes",
  "Written case study",
  "Customer handled",
];

/*
  A slow scrolling banner of what's in every case study. It's decorative (the
  same list is in "What you get"), has a pause button, and stays still for
  people who prefer reduced motion.
*/
export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="display whitespace-nowrap px-6 md:px-8 text-[1.6rem] md:text-[2.5rem] text-cream">
            {item}
          </span>
          <svg width="26" height="26" viewBox="0 0 16 18" className="shrink-0 text-dark" aria-hidden="true">
            <path d="M15 9L1 17V1L15 9Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="relative overflow-hidden py-10 md:py-14" aria-label="What's in every case study">
      <div className="-mx-4 -rotate-[1.5deg] overflow-hidden border-y-2 border-dark bg-accent-strong py-4 md:py-6" aria-hidden="true">
        <div className="marquee-track flex w-max" data-paused={paused}>
          {row}
          {row}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute bottom-1 right-4 md:bottom-2 md:right-6 rounded-full border-2 border-dark bg-cream px-3 py-1 text-foreground font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
        aria-pressed={paused}
      >
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> scrolling banner</span>
      </button>
    </section>
  );
}
