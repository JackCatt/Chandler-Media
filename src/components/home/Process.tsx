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
    <section className="border-b border-line px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-[760px]">
          <SectionLabel scene="03">How it works</SectionLabel>
          <h2 className="display text-[2.25rem] sm:text-[2.75rem] md:text-[3rem]">
            A clear process. <span className="text-dim">Built around your customer&rsquo;s diary, not ours.</span>
          </h2>
          <p className="mt-6 max-w-[600px] text-[17px] leading-[1.65] text-muted">
            Chasing customers, booking diaries, wrangling approvals. That&rsquo;s usually why case
            studies stall. It&rsquo;s our job, not yours.{" "}
            <Draft note="time estimate">All in, expect to spend under two hours on each one.</Draft>
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <ScrollReveal as="li" key={s.title} stagger={i + 1} className="flex flex-col bg-surface p-6 md:p-7">
              <span className="mono-label">Step {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-2 mt-5 text-[16px] font-medium tracking-[-0.01em]">{s.title}</h3>
              <p className="text-[14px] leading-[1.65] text-muted">{s.desc}</p>
              {showDrafts && (
                <p className="mono-label mt-auto pt-6 text-[11px]">
                  <span className="sr-only">Your time: </span>
                  <span aria-hidden="true">You: </span>
                  <span className="text-text">{s.time}</span>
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
    </section>
  );
}
