import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import VideoPlayer from "@/components/VideoPlayer";
import CaseStudyCard from "@/components/CaseStudyCard";
import CTABand from "@/components/CTABand";
import SectionLabel from "@/components/SectionLabel";
import ScrollReveal from "@/components/ScrollReveal";
import Check from "@/components/Check";
import { showDrafts } from "@/lib/site";
import { getCaseStudies, getCaseStudy, posterFor, toSummary } from "@/lib/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const poster = posterFor(study);
  return {
    title: `${study.client}: ${study.title}`,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      type: "video.other",
      title: `${study.client}: ${study.title}`,
      description: study.summary,
      images: poster ? [{ url: poster, width: 1600, height: 900, alt: `${study.client} case study film` }] : undefined,
    },
  };
}

/* Markdown -> HTML. "CHECK:" in the text becomes a visible yellow draft tag. */
function renderStory(md: string) {
  const html = marked.parse(md, { async: false });
  return html.replace(/CHECK:/g, '<span class="check-tag">CHECK</span>');
}

export default async function CaseStudyPage(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const others = getCaseStudies()
    .filter((c) => c.slug !== study.slug)
    .slice(0, 2)
    .map(toSummary);

  const facts = [
    { label: "Client", value: study.client },
    { label: "Sector", value: study.sectors.join(", ") },
    ...(study.duration ? [{ label: "Film", value: study.duration }] : []),
  ];

  const blocks = [
    { label: "The challenge", text: study.challenge, extra: null },
    {
      label: "What we made",
      text: study.solution,
      extra: study.deliverables.length ? (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Deliverables">
          {study.deliverables.map((d) => (
            <li
              key={d}
              className="rounded-full border border-border-light bg-cream px-3 py-1 text-[13px] font-medium"
            >
              {d}
            </li>
          ))}
        </ul>
      ) : null,
    },
    { label: "The result", text: study.result, extra: null },
  ].filter((b) => showDrafts || b.text); // empty blocks are left out of the live site

  return (
    <>
      <section className="dark-section text-text-on-dark pt-32 md:pt-44">
        <div className="mx-auto max-w-[1296px] px-6 md:px-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-dark">
              <li>
                <Link href="/case-studies" className="hover:text-text-on-dark transition-colors duration-200">
                  Case studies
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-text-on-dark">
                {study.client}
              </li>
            </ol>
          </nav>
          <h1 className="max-w-[920px] text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] font-bold leading-[1.04] tracking-[-0.035em]">
            {study.title}
          </h1>
          <p className="mt-6 max-w-[640px] text-[17px] md:text-[19px] leading-[1.65] text-muted-dark">
            {study.summary}
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-[0.14em]">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-2">
                <dt className="text-muted-dark">{f.label}</dt>
                <dd className="text-text-on-dark">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-14 md:mt-20">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1296px] px-6 md:px-12">
            <VideoPlayer
              youtubeId={study.youtubeId}
              start={study.youtubeStart}
              title={`${study.client}: ${study.title}`}
              poster={posterFor(study)}
              preload
              viewfinder
              label={study.client}
              className="shadow-[0_30px_80px_-20px_rgba(23,22,27,0.55)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 md:px-12 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto max-w-[1200px]">
          {blocks.length > 0 && (
          <ol
            className={`grid gap-px overflow-hidden rounded-lg border border-border-light bg-border-light ${
              ["", "max-w-[760px]", "md:grid-cols-2", "md:grid-cols-3"][blocks.length]
            }`}
          >
            {blocks.map((b, i) => (
              <li key={b.label} className="bg-white-section p-7 md:p-8">
                <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
                  <span className="text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true"> — </span>
                  {b.label}
                </h2>
                <p className="text-[17px] leading-[1.65]">
                  {b.text ?? <Check note={`${b.label.toLowerCase()}`} />}
                </p>
                {b.extra}
              </li>
            ))}
          </ol>
          )}

          {(study.quote || study.results.length > 0) && (
            <div className="mt-16 grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
              {study.quote && (
                <figure className="border-l-2 border-accent pl-6 md:pl-8">
                  <blockquote className="text-[1.5rem] md:text-[1.9rem] font-semibold leading-[1.25] tracking-[-0.02em]">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                  {study.quoteName && (
                    <figcaption className="mt-5 text-[15px]">
                      <span className="font-semibold">{study.quoteName}</span>
                      {study.quoteRole && <span className="text-muted">, {study.quoteRole}</span>}
                    </figcaption>
                  )}
                </figure>
              )}
              {study.results.length > 0 && (
                <div className={study.quote ? "" : "md:col-span-2"}>
                  <SectionLabel>Results</SectionLabel>
                  <ul className="space-y-4">
                    {study.results.map((r) => (
                      <li key={r} className="border-b border-border-light pb-4 text-[18px] font-semibold leading-snug">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {study.body && (
            <div className="mt-16 max-w-[680px]">
              <SectionLabel>The full story</SectionLabel>
              <article className="story" dangerouslySetInnerHTML={{ __html: renderStory(study.body) }} />
            </div>
          )}
        </div>
      </section>

      {others.length > 0 && (
        <section className="dark-section text-text-on-dark px-6 md:px-12 py-20 md:py-28">
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel dark>Up next</SectionLabel>
                <h2 className="text-[2rem] md:text-[2.4rem] font-bold leading-[1.1] tracking-[-0.03em]">
                  More case studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent-soft hover:text-text-on-dark transition-colors duration-200"
              >
                All case studies →
              </Link>
            </div>
            <div className="grid gap-14 md:grid-cols-2 md:gap-8">
              {others.map((s, i) => (
                <ScrollReveal key={s.slug} stagger={i + 1}>
                  <CaseStudyCard study={s} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand
        label="Your story next"
        title="Want one of these for your best customer?"
        text="Book a 15-minute call. We'll talk through who to feature and how little of your time it takes."
      />
    </>
  );
}
