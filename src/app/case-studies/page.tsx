import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { FilterableGrid, Grid } from "@/components/CaseStudyGrid";
import { getCaseStudies, toSummary, usedSectors } from "@/lib/case-studies";
import { MIN_CASE_STUDIES_FOR_FILTER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Case study films we've made for fintech, financial services and B2B tech brands, including Lightspeed, Maven and Company Watch.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const studies = getCaseStudies().map(toSummary);
  // Filtering a handful of films is just friction, so the filter waits until there are enough.
  const sectors = studies.length >= MIN_CASE_STUDIES_FOR_FILTER ? usedSectors(studies) : [];

  return (
    <>
      <PageHeader
        label="The work"
        title="Case studies"
        intro="Real customers, telling their own stories, for fintech, financial services and B2B tech brands."
        compact
      />
      <section className="bg-cream px-6 md:px-12 py-12 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          {/* The fallback is the full, unfiltered grid: it's what search engines
              and visitors without JavaScript see. */}
          <Suspense fallback={<Grid studies={studies} sectors={sectors} active={null} />}>
            <FilterableGrid studies={studies} sectors={sectors} />
          </Suspense>
        </div>
      </section>
      <CTABand
        label="Your story next"
        title="Your customers have stories like these."
        text="Book a 15-minute call and we'll help you work out which one to tell first."
      />
    </>
  );
}
