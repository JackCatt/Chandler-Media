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
              className="rounded-md border border-line-strong px-2.5 py-1 text-[13px] text-muted"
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
      <section className="grid-bg px-6 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="mono-label flex flex-wrap items-center gap-2">
              <li>
                <Link href="/case-studies" className="transition-colors duration-200 hover:text-text">
                  Case studies
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-text">
                {study.client}
              </li>
            </ol>
          </nav>
          <h1 className="display max-w-[900px] text-[2.5rem] sm:text-[3.25rem] md:text-[4rem]">{study.title}</h1>
          <p className="mt-6 max-w-[640px] text-[17px] leading-[1.65] text-muted md:text-[19px]">{study.summary}</p>
          <dl className="mt-10 flex max-w-[720px] flex-wrap gap-px overflow-hidden rounded-xl border border-line bg-line">
            {facts.map((f) => (
              <div key={f.label} className="min-w-[140px] flex-1 bg-surface px-5 py-4">
                <dt className="mono-label">{f.label}</dt>
                <dd className="mt-1.5 text-[15px]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="glow-under mt-14 md:mt-16">
            <VideoPlayer
              youtubeId={study.youtubeId}
              start={study.youtubeStart}
              title={`${study.client}: ${study.title}`}
              poster={posterFor(study)}
              preload
              cta="Watch the film"
              meta={study.duration ? `${study.client} · ${study.duration}` : study.client}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          {blocks.length > 0 && (
          <ol
            className={`grid gap-px overflow-hidden rounded-[14px] border border-line bg-line ${
              ["", "max-w-[760px]", "md:grid-cols-2", "md:grid-cols-3"][blocks.length]
            }`}
          >
            {blocks.map((b, i) => (
              <li key={b.label} className="bg-surface p-7 md:p-8">
                <h2 className="mono-label mb-4">
                  <span className="text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true"> · </span>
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
                <figure className="border-l border-accent pl-6 md:pl-8">
                  <blockquote className="display text-[1.5rem] md:text-[1.9rem]">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                  {study.quoteName && (
                    <figcaption className="mt-5 text-[15px]">
                      <span className="font-medium">{study.quoteName}</span>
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
                      <li key={r} className="border-b border-line pb-4 text-[18px] font-medium leading-snug">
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
        <section className="border-t border-line px-6 md:px-12 py-20 md:py-28">
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>Up next</SectionLabel>
                <h2 className="display text-[2rem] md:text-[2.5rem]">
                  More case studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="self-start border-b border-line-strong pb-1 text-[14px] text-text hover:border-text md:self-auto"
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
        title="Want one of these for your best customer?"
        text="Book a 15-minute call. We'll talk through who to feature and how little of your time it takes."
      />
    </>
  );
}
