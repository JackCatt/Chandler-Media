import Link from "next/link";
import { getFeaturedCaseStudies } from "@/lib/case-studies";
import { site } from "@/lib/site";
import WorkTile from "../WorkTile";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

/*
  A mixed-size grid of the work. The last cell is always an invitation, so the
  grid looks complete with any number of films.
  Layout on desktop (12 columns): [7 | 5] then [5 | 7], repeating.
*/
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export default function Work() {
  const studies = getFeaturedCaseStudies(3);
  if (studies.length === 0) return null;
  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel scene="01">The work</SectionLabel>
            <h2 className="display text-[2.75rem] sm:text-[3.5rem] md:text-[4.75rem]">
              Stories we&rsquo;ve told.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-[15px] font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
          >
            All case studies →
          </Link>
        </div>

        <ul className="grid gap-4 md:grid-cols-12 md:gap-5">
          {studies.map((s, i) => (
            <ScrollReveal as="li" key={s.slug} stagger={i} className={`flex ${spans[i % 4]}`}>
              <WorkTile
                study={s}
                className="w-full md:min-h-[440px]"
                sizes={i % 4 === 0 || i % 4 === 3 ? "(min-width: 768px) 700px, 100vw" : "(min-width: 768px) 500px, 100vw"}
              />
            </ScrollReveal>
          ))}
          <ScrollReveal as="li" stagger={studies.length} className={`flex ${spans[studies.length % 4]}`}>
            <a
              href={site.bookingUrl}
              className="group flex min-h-[300px] w-full flex-col justify-between rounded-[20px] border-2 border-dark bg-accent-strong p-5 text-cream shadow-[6px_6px_0_#17161B] transition-[transform,box-shadow] duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_#17161B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark md:min-h-[440px] md:rounded-[24px] md:p-7"
            >
              <span className="display text-[2.6rem] md:text-[3.75rem]">
                Your story
                <br />
                next.
              </span>
              <span className="flex items-end justify-between gap-6">
                <span className="max-w-[340px] text-[16px] leading-[1.55]">
                  Got a customer who loves what you do? Book a 15-minute call and we&rsquo;ll tell
                  you if their story would make a strong film.
                </span>
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-dark bg-cream text-[20px] text-foreground transition-transform duration-300 group-hover:rotate-[-45deg]"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </a>
          </ScrollReveal>
        </ul>
      </div>
    </section>
  );
}
