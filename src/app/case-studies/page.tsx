import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { FilterableGrid, Grid } from "@/components/CaseStudyGrid";
import { getCaseStudies, toSummary, usedSectors } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Case study films we've made for fintech, financial services and B2B tech brands, including Lightspeed, Maven and Company Watch.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const studies = getCaseStudies().map(toSummary);
  const sectors = usedSectors(studies);

  return (
    <>
      <PageHeader
        label="The work"
        title="Case studies"
        intro="Real customers, telling their own stories. Pick a sector, or just press play."
      />
      <section className="bg-cream px-6 md:px-12 py-16 md:py-24">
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
