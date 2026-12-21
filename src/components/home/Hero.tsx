import Link from "next/link";
import { formatPrice, plans, showPrices, site } from "@/lib/site";
import { posterFor } from "@/lib/case-studies";
import Button from "../Button";
import VideoPlayer from "../VideoPlayer";
import Check from "../Check";

export default function Hero() {
  const from = Math.min(...plans.map((p) => p.price));
  return (
    <section className="dark-section text-text-on-dark">
      <div className="mx-auto max-w-[1296px] px-6 md:px-12 pt-32 md:pt-44">
        <p className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-dark">
          <span className="rec-dot inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>
            <span className="text-text-on-dark">Rec</span>
            <span aria-hidden="true"> · </span>
            Case study films for fintech, financial services &amp; B2B tech
          </span>
        </p>

        <h1 className="max-w-[920px] text-[2.75rem] sm:text-[3.75rem] md:text-[4.75rem] lg:text-[5.5rem] font-bold leading-[1.02] tracking-[-0.035em]">
          Your happiest customer,{" "}
          <span className="relative whitespace-nowrap">
            on camera
            <span className="absolute -bottom-1 left-0 right-0 h-[0.08em] bg-accent" aria-hidden="true" />
          </span>
          .
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[560px] text-[17px] md:text-[19px] leading-[1.65] text-muted-dark">
            We turn one customer interview into a case study film and a full kit of assets for your
            marketing and sales teams. We look after your customer, too: briefing, scheduling and
            sign-off.
          </p>
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap gap-3">
              <Button href={site.bookingUrl}>Book a 15-minute call</Button>
              <Button href="/case-studies" variant="ghost-dark">
                See the work
              </Button>
            </div>
            {showPrices && (
              <p className="font-mono text-[11px] tracking-[0.08em] text-muted-dark">
                [ from {formatPrice(from)} per case study + VAT<Check note="prices" /> ]
              </p>
            )}
          </div>
        </div>
      </div>

      {/* The showreel. It sits half in the dark hero and half in the cream section below. */}
      <div className="relative mt-16 md:mt-24">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1296px] px-6 md:px-12">
          <VideoPlayer
            youtubeId={site.showreel.youtubeId}
            start={site.showreel.start}
            title="Chandler Media showreel"
            poster={site.showreel.poster ?? posterFor({ youtubeId: site.showreel.youtubeId })}
            preload
            viewfinder
            label="Showreel"
            className="shadow-[0_30px_80px_-20px_rgba(23,22,27,0.55)]"
          />
          <p className="mt-4 flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>Chandler Media — Showreel</span>
            <Link href="/case-studies" className="text-accent-ink hover:underline underline-offset-4">
              All case studies →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
