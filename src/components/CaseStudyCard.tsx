import Image from "next/image";
import Link from "next/link";
import { type CaseStudySummary, posterFor } from "@/lib/case-study-shared";

/* A case study card: a 16:10 still, a mono meta row, the title and summary.
   The title is the link; its ::after stretches over the whole card. */
export default function CaseStudyCard({
  study,
  large = false,
  headingLevel: H = "h3",
}: {
  study: CaseStudySummary;
  large?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const poster = posterFor(study);
  const id = `cs-${study.slug}`;
  return (
    <div className="group relative">
      <div className={`relative mb-5 overflow-hidden rounded-xl border border-line bg-surface ${large ? "aspect-video" : "aspect-[16/10]"}`}>
        {poster && (
          <Image
            src={poster}
            alt=""
            fill
            sizes={large ? "(min-width: 1200px) 1200px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
            unoptimized={poster.startsWith("http")}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        {!study.youtubeId && (
          <span className="mono-label absolute left-3 top-3 rounded-full border border-line-strong bg-bg/70 px-2.5 py-1 text-text backdrop-blur-sm" aria-hidden="true">
            Film coming soon
          </span>
        )}
      </div>

      <p className="mono-label mb-2.5 flex justify-between gap-4" aria-hidden="true">
        <span>{study.client}</span>
        <span className="text-right">{study.sectors.join(" · ")}</span>
      </p>
      <H className={`mb-2 font-medium tracking-[-0.02em] ${large ? "text-[1.5rem] md:text-[1.75rem]" : "text-[1.25rem]"}`}>
        <Link
          href={`/case-studies/${study.slug}`}
          aria-describedby={`${id}-client ${id}-summary`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cream"
        >
          {study.title}
          <span className="ml-1.5 inline-block text-muted transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
        <span id={`${id}-client`} className="sr-only">Client: {study.client}.</span>
      </H>
      <p id={`${id}-summary`} className="max-w-[560px] text-[14px] leading-[1.65] text-muted">
        {study.summary}
      </p>
    </div>
  );
}
