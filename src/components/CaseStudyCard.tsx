import Image from "next/image";
import Link from "next/link";
import PhotoBlur from "./PhotoBlur";
import { hasFilm } from "@/lib/film";
import { type CaseStudySummary, posterFor } from "@/lib/case-study-shared";

/* A case study card: the still fills it, and the words sit in the soft blur at
   the foot. The title is the link; its ::after stretches over the whole card. */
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
  const sizes = large ? "(min-width: 1200px) 1200px, 180vw" : "(min-width: 768px) 900px, 180vw";
  const id = `cs-${study.slug}`;
  return (
    <div
      className={`${large ? "" : "grow-card"} group relative overflow-hidden rounded-[32px] bg-surface md:rounded-[40px] ${
        large ? "aspect-[4/5] md:aspect-[2/1]" : "aspect-[4/5]"
      }`}
    >
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          unoptimized={poster.startsWith("http")}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: study.posterPosition ?? "50% 30%" }}
        />
      )}
      {poster && <PhotoBlur src={poster} position={study.posterPosition ?? "50% 30%"} sizes={sizes} />}
      {!hasFilm(study) && (
        <span className="absolute left-5 top-5 rounded-full bg-bg/60 px-3.5 py-1.5 text-[14px] backdrop-blur-md" aria-hidden="true">
          Film coming soon
        </span>
      )}
      <div className={`absolute inset-x-0 bottom-0 p-7 ${large ? "md:p-10" : ""}`}>
        <p className="mb-1.5 text-[15px] text-text/80" aria-hidden="true">
          {study.client}, {study.sectors.join(" and ").toLowerCase()}
        </p>
        <H className={`font-semibold leading-[1.12] tracking-[-0.02em] ${large ? "text-[1.6rem] md:text-[2.25rem]" : "text-[1.6rem]"}`}>
          <Link
            href={`/case-studies/${study.slug}`}
            aria-describedby={`${id}-client ${id}-summary`}
            className="after:absolute after:inset-0 after:rounded-[32px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-cream md:after:rounded-[40px]"
          >
            {study.title}
          </Link>
          <span id={`${id}-client`} className="sr-only">Client: {study.client}.</span>
        </H>
        <p id={`${id}-summary`} className="mt-2 max-w-[560px] text-[15px] leading-[1.45] text-text/80">
          {study.summary}
        </p>
      </div>
    </div>
  );
}
