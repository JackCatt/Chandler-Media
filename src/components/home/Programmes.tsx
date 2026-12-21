import Link from "next/link";
import { isLive, plans, site } from "@/lib/site";
import Button from "../Button";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

/* Ways to buy. No prices on the site: the call is where that conversation happens. */
export default function Programmes() {
  return (
    <section className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel scene="04">Ways to buy</SectionLabel>
        <h2 className="display max-w-[760px] text-[2.25rem] sm:text-[2.75rem] md:text-[3rem]">
          Buy one. <span className="text-dim">Or spread the cost across the year.</span>
        </h2>
        <p className="mt-6 max-w-[600px] text-[17px] leading-[1.65] text-muted">
          Every option includes the full kit. Programmes give you a steady flow of new stories and
          a lower rate per case study.
        </p>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => (
            <ScrollReveal
              as="li"
              key={p.id}
              stagger={i + 1}
              className={`flex flex-col rounded-[14px] border p-7 ${
                p.featured
                  ? "border-accent/50 bg-[linear-gradient(180deg,rgba(245,27,26,0.08),var(--surface)_45%)]"
                  : "border-line bg-surface"
              }`}
            >
              <h3 className="mono-label">{p.name}</h3>
              <p className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.025em]">{p.summary}</p>
              <ul className="my-6 space-y-2.5 text-[14px] text-muted">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-text" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>
              <Button href={site.bookingUrl} variant={p.featured ? "primary" : "ghost"} className="mt-auto w-full">
                {p.cta}
                <span className="sr-only">: {p.name}</span>
              </Button>
            </ScrollReveal>
          ))}
        </ul>

        {isLive("/programmes") && (
          <p className="mt-8 text-[14px]">
            <Link href="/programmes" className="border-b border-line-strong pb-1 text-text hover:border-text">
              How programmes work →
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
