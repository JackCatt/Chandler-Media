"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const caseStudies = [
  {
    tag: "Fintech · Payments",
    title: "Lightspeed",
    desc: "The story of a Lightspeed customer and the partnership behind their success.",
    youtubeId: "aAFTsUskkqk",
    youtubeStart: 2,
    thumbnail: "/thumb-lightspeed.png",
  },
  {
    tag: "VC · Investment",
    title: "Maven Investment Partners",
    desc: "Showcasing how one of Maven's investee companies is putting their funding to work.",
    youtubeId: null,
    youtubeStart: 0,
    thumbnail: "/thumb-maven.png",
    video: "/video-maven.mov",
  },
  {
    tag: "Financial Services",
    title: "Company Watch",
    desc: "A filmed conversation between Company Watch's founder and a market specialist, built to deliver genuine thought leadership.",
    youtubeId: "aGqoYMRGuCw",
    youtubeStart: 0,
    thumbnail: null,
  },
];

function VideoCard({
  study,
}: {
  study: (typeof caseStudies)[number];
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group">
      <div
        className="relative aspect-[16/10] rounded-lg overflow-hidden cursor-pointer mb-5 border border-border-dark group-hover:border-text-on-dark/[0.12] transition-[border-color] duration-300"
        onClick={() => !playing && setPlaying(true)}
      >
        {playing && study.youtubeId && (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${study.youtubeId}?autoplay=1&rel=0&start=${study.youtubeStart}&modestbranding=1`}
            title={study.title}
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        )}
        {playing && !study.youtubeId && "video" in study && (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            playsInline
            controls
          >
            <source src={(study as { video: string }).video} />
          </video>
        )}
        {!playing && study.thumbnail && (
          <Image
            src={study.thumbnail}
            alt={study.title}
            fill
            className="object-cover brightness-[0.6]"
          />
        )}
        {!playing && !study.thumbnail && study.youtubeId && (
          <Image
            src={`https://img.youtube.com/vi/${study.youtubeId}/hqdefault.jpg`}
            alt={study.title}
            fill
            className="object-cover brightness-[0.6]"
            unoptimized
          />
        )}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-text-on-dark/30 flex items-center justify-center bg-dark/40 backdrop-blur-sm">
              <svg width="16" height="18" viewBox="0 0 16 18" fill="none" className="ml-0.5">
                <path d="M15 9L1 17V1L15 9Z" fill="#F51B1A" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <p className="font-mono text-[10px] tracking-[0.12em] text-muted-dark mb-2">
        {study.tag}
      </p>
      <h3 className="text-[15px] font-semibold text-text-on-dark mb-1.5">
        {study.title}
      </h3>
      <p className="text-[13px] leading-[1.7] text-muted-dark">
        {study.desc}
      </p>
    </div>
  );
}

export default function Proof() {
  return (
    <section className="dark-section text-text-on-dark py-20 md:py-28 px-8 md:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[720px] mb-16">
          <ScrollReveal>
            <div className="mb-6">
              <div className="w-8 h-[2px] bg-accent mb-5" />
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-dark">
                Proof
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger={1}>
            <h2 className="text-[1.75rem] sm:text-[2.1rem] md:text-[2.5rem] font-bold leading-[1.15] tracking-[-0.025em] text-text-on-dark">
              Stories we&rsquo;ve told.
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {caseStudies.map((study, i) => (
            <ScrollReveal key={i} stagger={i + 1}>
              <VideoCard study={study} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
