import Link from "next/link";
import { getFeaturedCaseStudies } from "@/lib/case-studies";
import CaseStudyCard from "../CaseStudyCard";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

export default function Work() {
  const [first, ...rest] = getFeaturedCaseStudies(3);
  if (!first) return null;
  return (
    <section className="dark-section text-text-on-dark px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel scene="02" dark>
              The work
            </SectionLabel>
            <h2 className="text-[2rem] sm:text-[2.4rem] md:text-[2.8rem] font-bold leading-[1.08] tracking-[-0.03em]">
              Stories we&rsquo;ve told.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent-soft hover:text-text-on-dark transition-colors duration-200"
          >
            All case studies →
          </Link>
        </div>

        <ScrollReveal className="mb-14 md:mb-16">
          <CaseStudyCard study={first} large />
        </ScrollReveal>
        <div className="grid gap-14 md:grid-cols-2 md:gap-8">
          {rest.map((s, i) => (
            <ScrollReveal key={s.slug} stagger={i + 1}>
              <CaseStudyCard study={s} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
