import Image from "next/image";
import Link from "next/link";
import { formatPrice, plans, showPrices, site } from "@/lib/site";
import Button from "../Button";
import VideoPlayer from "../VideoPlayer";
import Check from "../Check";

/* A small film frame set into the headline, like a word made of footage. */
function Frame({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      className={`relative mx-[0.06em] inline-block h-[0.72em] w-[1.35em] overflow-hidden rounded-[0.14em] align-[0.02em] ring-1 ring-text-on-dark/15 ${className}`}
      aria-hidden="true"
    >
      <Image src={src} alt="" fill sizes="160px" className="object-cover" />
    </span>
  );
}

export default function Hero() {
  const from = Math.min(...plans.map((p) => p.price));
  return (
    <section className="dark-section text-text-on-dark">
      <div className="mx-auto max-w-[1296px] px-6 md:px-12 pt-32 md:pt-40">
        <p className="mb-8 flex items-center gap-3 text-[14px] md:text-[15px] font-medium text-muted-dark">
          <span className="flex items-center gap-2 rounded-full border border-text-on-dark/15 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-text-on-dark">
            <span className="rec-dot inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            REC
          </span>
          Case study films for fintech, financial services &amp; B2B tech
        </p>

        <h1 className="display max-w-[1150px] text-[3.6rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem]">
          Your
          <Frame src="/stills/lightspeed.jpg" className="-rotate-3" />
          happiest customer, <span className="whitespace-nowrap text-accent">
            on camera
            <span
              className="rec-dot ml-[0.08em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-accent align-[0.62em]"
              aria-hidden="true"
            />
          </span>
        </h1>

        <div className="mt-10 md:mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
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

      {/* The showreel sits half in the dark hero and half in the section below. */}
      <div className="relative mt-16 md:mt-20">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-accent-strong" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1296px] px-6 md:px-12">
          <VideoPlayer
            youtubeId={site.showreel.youtubeId}
            start={site.showreel.start}
            title="Chandler Media showreel"
            poster={site.showreel.poster}
            preload
            viewfinder
            label="Showreel"
            className="shadow-[0_40px_90px_-30px_rgba(23,22,27,0.8)]"
          />
          <p className="flex justify-between pt-4 pb-2 text-[14px] font-semibold text-cream">
            <span>Our showreel</span>
            <Link href="/case-studies" className="underline decoration-cream/50 underline-offset-4 hover:decoration-cream">
              All case studies →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
