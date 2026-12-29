import Link from "next/link";
import { getFeaturedCaseStudies } from "@/lib/case-studies";
import CaseStudyCard from "../CaseStudyCard";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

export default function Work() {
  const studies = getFeaturedCaseStudies(3);
  if (studies.length === 0) return null;
  return (
    <section className="px-4 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex px-2 md:px-0 flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="display text-[2.25rem] sm:text-[2.75rem] md:text-[3rem]">Stories we&rsquo;ve told.</h2>
          </div>
          <Link
            href="/case-studies"
            className="self-start border-b border-line-strong pb-1 text-[14px] text-text transition-colors duration-200 hover:border-text md:self-auto"
          >
            All case studies →
          </Link>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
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
