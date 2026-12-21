import Image from "next/image";
import Link from "next/link";
import { type CaseStudySummary, posterFor } from "@/lib/case-study-shared";

export default function CaseStudyCard({
  study,
  large = false,
  dark = true,
  headingLevel: H = "h3",
}: {
  study: CaseStudySummary;
  large?: boolean;
  dark?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const poster = posterFor(study);
  const id = `cs-${study.slug}`;
  return (
    /* The title is the link; its ::after stretches over the whole card. */
    <div className="group relative">
      <div className="relative mb-5 aspect-video overflow-hidden rounded-lg bg-dark-raised">
        {poster && (
          <Image
            src={poster}
            alt=""
            fill
            sizes={large ? "(min-width: 1200px) 1100px, 100vw" : "(min-width: 768px) 550px, 100vw"}
            unoptimized={poster.startsWith("http")}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between md:bottom-5 md:left-5 md:right-5">
          <span aria-hidden="true" className="flex items-center gap-2.5 rounded-full bg-dark/70 py-1.5 pl-1.5 pr-3.5 backdrop-blur-sm font-mono text-[11px] uppercase tracking-[0.14em] text-text-on-dark">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-strong transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
              <svg width="8" height="9" viewBox="0 0 16 18" className="ml-px">
                <path d="M15 9L1 17V1L15 9Z" fill="#fff" />
              </svg>
            </span>
            {study.youtubeId ? "Watch" : "Coming soon"}
            {study.duration && <span className="text-text-on-dark/70">{study.duration}</span>}
          </span>
        </div>
      </div>

      <p aria-hidden="true" className={`mb-2 font-mono text-[11px] uppercase tracking-[0.14em] ${dark ? "text-muted-dark" : "text-muted"}`}>
        {study.client}
        <span aria-hidden="true"> · </span>
        {study.sectors.join(" · ")}
      </p>
      <H
        className={`mb-2 font-semibold tracking-[-0.015em] ${large ? "text-[1.5rem] md:text-[1.9rem]" : "text-[1.2rem] md:text-[1.35rem]"} ${dark ? "text-text-on-dark" : "text-foreground"}`}
      >
        <Link
          href={`/case-studies/${study.slug}`}
          aria-describedby={`${id}-client ${id}-summary`}
          className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
          {study.title}
        </Link>
        <span id={`${id}-client`} className="sr-only">Client: {study.client}.</span>
      </H>
      <p id={`${id}-summary`} className={`max-w-[560px] text-[15px] leading-[1.7] ${dark ? "text-muted-dark" : "text-muted"}`}>
        {study.summary}
      </p>
    </div>
  );
}
