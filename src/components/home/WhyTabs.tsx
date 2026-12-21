"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type Reason = { title: string; text: string; image: string; draft?: React.ReactNode };

/*
  "Why Chandler": a list of big reasons on the left; choosing one shows its
  detail on the right. Built as accessible tabs (arrow keys move between them).
*/
export default function WhyTabs({ reasons }: { reasons: Reason[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = reasons.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const r = reasons[active];
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-14">
      <div role="tablist" aria-orientation="vertical" aria-label="Why Chandler Media" className="flex flex-col">
        {reasons.map((reason, i) => {
          const on = i === active;
          return (
            <button
              key={reason.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`why-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="why-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group flex items-baseline gap-4 border-b-2 border-dark/10 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark md:py-4 ${
                on ? "text-foreground" : "text-foreground/60 hover:text-foreground/80"
              }`}
            >
              <span className="w-7 shrink-0 font-mono text-[12px] font-semibold text-accent-ink" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="display text-[1.2rem] sm:text-[1.5rem] md:text-[1.85rem]">
                {reason.title}
                {reason.draft && <span className="align-middle font-sans text-[13px]">{reason.draft}</span>}
              </span>
              <span
                className={`ml-auto self-center text-[22px] text-accent transition-[opacity,transform] duration-300 ${
                  on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                }`}
                aria-hidden="true"
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="why-panel"
        role="tabpanel"
        aria-labelledby={`why-tab-${active}`}
        tabIndex={0}
        className="self-start rounded-[20px] border-2 border-dark bg-cream p-3 shadow-[6px_6px_0_#17161B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark md:sticky md:top-28"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-dark">
          <Image key={r.image} src={r.image} alt="" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
        </div>
        <div className="px-3 pb-4 pt-6 md:px-4">
          <h3 className="mb-3 text-[1.35rem] font-semibold tracking-[-0.015em]">{r.title}</h3>
          <p className="text-[16px] leading-[1.7] text-muted">{r.text}</p>
        </div>
      </div>
    </div>
  );
}
