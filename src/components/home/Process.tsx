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
    <section id="how-it-works" className="scroll-mt-20 px-4 py-16 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="px-2 md:px-0 lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="display text-[2.25rem] sm:text-[2.75rem] md:text-[3.5rem]">
            You pick the customer. <span className="text-dim">We do the rest.</span>
          </h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-[1.55] text-muted">
            Chasing customers, booking diaries, wrangling approvals. That&rsquo;s usually why case
            studies stall. It&rsquo;s our job, not yours.{" "}
            <Draft note="time estimate">All in, expect to spend under two hours on each one.</Draft>
          </p>
        </div>

        <div>
          <ol className="grid gap-3">
            {steps.map((s, i) => (
              <ScrollReveal as="li" key={s.title} className="glass flex items-start gap-5 p-5 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[17px] font-medium" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-[1.25rem] font-medium leading-tight tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">{s.desc}</p>
                </div>
                {showDrafts && (
                  <p className="shrink-0 text-[14px]">
                    <span className="text-muted">You: </span>
                    {s.time}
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
            <Link href="/how-it-works" className="border-b border-line-strong pb-1 text-text hover:border-text">
              The full process →
            </Link>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
