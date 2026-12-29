"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
  A mock-up of the client dashboard, for show only: nothing in it can be pressed.
  When it scrolls into view the pointer moves to "Approve film" and the film is
  signed off, once. It starts approved for people who prefer reduced motion.
  The project details are invented, so don't put a real client's name on it.
*/
const notes = ["Trim the opening", "Make the logo bigger", "Use the second answer"];
const versions = [
  { name: "Second draft", when: "Today" },
  { name: "First draft", when: "Last week" },
];

export default function ApprovalMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<"waiting" | "moving" | "approved">("waiting");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (still) return setStep("approved");
        timers.push(setTimeout(() => setStep("moving"), 700), setTimeout(() => setStep("approved"), 2100));
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const approved = step === "approved";

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Mock-up of a client dashboard: the second draft of a hero film is watched, the notes are ticked off and the film is approved"
      className="overflow-hidden rounded-[24px] border border-line-strong bg-[#141011] md:rounded-[32px]"
    >
      <div aria-hidden="true" className="md:grid md:grid-cols-[180px_1fr] lg:grid-cols-[210px_1fr]">
        {/* Menu */}
        <div className="hidden border-r border-line p-5 md:block">
          <Image src="/logo-white.png" alt="" width={180} height={28} className="mb-8 h-4 w-auto" />
          {["Overview", "Films", "Files", "Shoot days", "Messages"].map((m) => (
            <p key={m} className={`mb-1 rounded-[12px] px-3 py-2.5 text-[15px] ${m === "Films" ? "bg-surface-2 text-text" : "text-muted"}`}>
              {m}
            </p>
          ))}
        </div>

        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] text-muted">Your customer story</p>
              <p className="text-[1.25rem] font-medium leading-tight tracking-[-0.02em] md:text-[1.5rem]">Hero film</p>
            </div>
            <span
              className={`inline-flex h-8 shrink-0 items-center rounded-full px-3.5 text-[13px] font-medium transition-colors duration-500 ${
                approved ? "bg-cream text-dark" : "bg-surface-2 text-text"
              }`}
            >
              {approved ? "Approved" : "Ready for you"}
            </span>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_270px]">
            {/* The film */}
            <div>
              <div className="relative aspect-video overflow-hidden rounded-[16px]">
                <Image src="/stills/process/interview.jpg" alt="" fill sizes="(min-width: 768px) 680px, 94vw" className="object-cover" />
                <div className={`absolute inset-0 flex items-center justify-center bg-bg/60 transition-opacity duration-500 ${approved ? "opacity-100" : "opacity-0"}`}>
                  <span className={`flex h-20 w-20 items-center justify-center rounded-full bg-white text-bg transition-transform duration-500 ${approved ? "scale-100" : "scale-50"}`}>
                    <Tick size={36} />
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 text-[13px] text-muted">
                <span>2:14</span>
                <span className="relative h-1.5 flex-1 rounded-full bg-surface-2">
                  <span className="absolute inset-y-0 left-0 w-[88%] rounded-full bg-text" />
                </span>
                <span>2:32</span>
              </div>
            </div>

            {/* Notes and sign-off */}
            <div className="flex flex-col gap-4">
              <div className="rounded-[16px] bg-surface p-4">
                <p className="mb-3 text-[14px] text-muted">Your notes, all done</p>
                {notes.map((n) => (
                  <p key={n} className="mt-2 flex items-center gap-2.5 text-[15px]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2">
                      <Tick size={12} />
                    </span>
                    {n}
                  </p>
                ))}
              </div>
              <div className="hidden rounded-[16px] bg-surface p-4 lg:block">
                {versions.map((v, i) => (
                  <p key={v.name} className={`flex justify-between text-[14px] ${i ? "mt-2 text-muted" : ""}`}>
                    <span>{v.name}</span>
                    <span className="text-muted">{v.when}</span>
                  </p>
                ))}
              </div>
              <div className="relative mt-auto">
                <span
                  className={`flex h-13 items-center justify-center gap-2 rounded-full text-[16px] font-medium transition-all duration-300 ${
                    approved ? "bg-cream text-dark" : "bg-white text-bg"
                  }`}
                >
                  {approved && <Tick size={18} />}
                  {approved ? "Film approved" : "Approve film"}
                </span>
                {/* The pointer */}
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  className={`absolute left-[68%] top-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition-transform duration-[1200ms] ease-out ${
                    step === "waiting" ? "-translate-x-24 -translate-y-28" : ""
                  }`}
                >
                  <path d="M5 2.5l14.5 11.2-6.6.8 3.6 6.6-2.8 1.4-3.5-6.7L5 20.5z" fill="#17110F" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tick({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
