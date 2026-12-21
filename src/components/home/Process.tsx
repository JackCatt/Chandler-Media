import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";
import { Draft } from "../Check";
import { isLive, showDrafts } from "@/lib/site";

// CHECK: the "your time" estimates and turnaround.
const steps = [
  {
    title: "You pick the customer",
    desc: "Tell us who's had a great result with you. Torn between a few? We'll help you choose.",
    time: "15 min",
  },
  {
    title: "We brief and book them",
    desc: "We explain what's involved, put them at ease and find a date that suits them.",
    time: "None",
  },
  {
    title: "We film the interview",
    desc: "A relaxed conversation, on site or remote. We put your customer at ease, so it feels like a chat, not a grilling.",
    time: "Optional",
  },
  {
    title: "Edit and approvals",
    desc: "You review the cut. We take your customer, and your compliance team if needed, through sign-off.",
    time: "About 1 hr",
  },
  {
    title: "The kit lands",
    desc: "Everything arrives in one shared folder, labelled and ready to use.",
    time: "None",
  },
];

export default function Process() {
  return (
    <section className="bg-white-section px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-[720px]">
          <SectionLabel scene="03">How it works</SectionLabel>
          <h2 className="mb-6 display text-[2.75rem] sm:text-[3.5rem] md:text-[4.25rem]">
            We do the awkward bits.
          </h2>
          <p className="text-[16px] leading-[1.75] text-muted">
            Chasing customers, booking diaries, wrangling approvals. That&rsquo;s usually why case
            studies stall. It&rsquo;s our job, not yours.{" "}
            <Draft note="time estimate">All in, expect to spend under two hours on each one.</Draft>
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-xl border border-border-light bg-border-light sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <ScrollReveal as="li" key={s.title} stagger={i + 1} className="flex flex-col bg-white-section p-5 sm:p-6 md:p-7 transition-colors duration-300 hover:bg-cream">
              <span className="display mb-3 text-[3.25rem] sm:mb-5 sm:text-[4.5rem] md:text-[5.5rem] text-accent" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mb-2 text-[17px] font-semibold leading-snug">{s.title}</h3>
              <p className="mb-6 text-[14px] leading-[1.7] text-muted">{s.desc}</p>
              {showDrafts && (
              <p className="mt-auto inline-flex items-center gap-2 self-start rounded-full border border-border-light bg-white-section px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M6 3v3l2 1.5" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span>
                  <span className="sr-only">Your time: </span>
                  <span aria-hidden="true" className="text-muted">You: </span>
                  {s.time}
                </span>
              </p>
              )}
            </ScrollReveal>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <Draft note="turnaround">Typically three to four weeks from filming to delivery.</Draft>
          </p>
          {isLive("/how-it-works") && (
            <Link href="/how-it-works" className="font-medium text-accent-ink hover:underline underline-offset-4">
              The full process →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
