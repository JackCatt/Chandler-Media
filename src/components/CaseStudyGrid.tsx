"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type CaseStudySummary, type Sector, sectorSlug } from "@/lib/case-study-shared";
import CaseStudyCard from "./CaseStudyCard";

/*
  The filterable grid on /case-studies. The filter is a set of links
  (?sector=payments), so each filtered view has its own shareable URL.
  Without JavaScript, every case study is shown.
*/
export function FilterableGrid({
  studies,
  sectors,
}: {
  studies: CaseStudySummary[];
  sectors: Sector[];
}) {
  const param = useSearchParams().get("sector");
  const active = sectors.find((s) => sectorSlug(s) === param) ?? null;
  return <Grid studies={studies} sectors={sectors} active={active} />;
}

export function Grid({
  studies,
  sectors,
  active,
}: {
  studies: CaseStudySummary[];
  sectors: Sector[];
  active: Sector | null;
}) {
  const shown = active ? studies.filter((s) => s.sectors.includes(active)) : studies;

  const chip = (label: string, href: string, current: boolean) => (
    <li key={label}>
      <Link
        href={href}
        scroll={false}
        aria-current={current ? "page" : undefined}
        className={`inline-flex items-center rounded-full border px-4 py-2 text-[14px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          current
            ? "border-foreground bg-foreground text-cream"
            : "border-border-light bg-white-section text-foreground hover:border-foreground/40"
        }`}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <>
      {sectors.length > 1 && (
        <nav aria-label="Filter by sector" className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2">
            {chip("All", "/case-studies", active === null)}
            {sectors.map((s) => chip(s, `/case-studies?sector=${sectorSlug(s)}`, active === s))}
          </ul>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? "film" : "films"}
            {active ? ` in ${active}` : ""}
          </p>
        </nav>
      )}

      {shown.length ? (
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {shown.map((s, i) => {
            // With an odd number of films, the first one runs full width so the grid never has a gap.
            const feature = i === 0 && shown.length % 2 === 1;
            return (
              <li key={s.slug} className={feature ? "md:col-span-2" : ""}>
                <CaseStudyCard study={s} dark={false} headingLevel="h2" large={feature} />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="py-16 text-center text-muted">
          Nothing in this sector yet.{" "}
          <Link href="/case-studies" scroll={false} className="text-accent-ink underline underline-offset-4">
            See all case studies
          </Link>
          .
        </p>
      )}
    </>
  );
}
