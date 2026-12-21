import Link from "next/link";
import { getFeaturedCaseStudies } from "@/lib/case-studies";
import CaseStudyCard from "../CaseStudyCard";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

export default function Work() {
  const studies = getFeaturedCaseStudies(3);
  if (studies.length === 0) return null;
  return (
    <section className="border-b border-line px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel scene="02">Selected work</SectionLabel>
            <h2 className="display text-[2.25rem] sm:text-[2.75rem] md:text-[3rem]">Stories we&rsquo;ve told.</h2>
          </div>
          <Link
            href="/case-studies"
            className="self-start border-b border-line-strong pb-1 text-[14px] text-text transition-colors duration-200 hover:border-text md:self-auto"
          >
            All case studies →
          </Link>
        </div>
        <ul className="grid gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {studies.map((s, i) => (
            <ScrollReveal as="li" key={s.slug} stagger={i + 1}>
              <CaseStudyCard study={s} />
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
