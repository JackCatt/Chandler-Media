import Link from "next/link";
import { formatPrice, plans, showPrices, site } from "@/lib/site";
import Button from "../Button";
import HeroVideo from "../HeroVideo";
import VideoPlayer from "../VideoPlayer";
import Check from "../Check";

export default function Hero() {
  const from = Math.min(...plans.map((p) => p.price));
  return (
    <>
      <section className="pt-[84px]">
        <div className="panel dark-section relative isolate flex min-h-[calc(100svh-96px)] flex-col justify-end text-text-on-dark md:min-h-[min(calc(100svh-104px),900px)]">
          <HeroVideo src={site.heroLoop || undefined} poster={site.heroPoster} />
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(23,22,27,0.92)_0%,rgba(23,22,27,0.55)_45%,rgba(23,22,27,0.25)_100%)]"
            aria-hidden="true"
          />
          {!site.heroLoop && (
            <p className="absolute left-4 top-5 z-10 md:left-6 md:top-7">
              <Check note="hero clip" />
            </p>
          )}

          <div className="relative px-6 pb-10 pt-32 md:px-12 md:pb-14">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border-2 border-cream/80 bg-dark/40 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur-sm md:text-[14px]">
              <span className="rec-dot inline-block h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              Case study films for fintech, financial services &amp; B2B tech
            </p>

            <h1 className="display max-w-[1100px] text-[3.4rem] sm:text-[5.25rem] md:text-[7rem] lg:text-[8.5rem]">
              Your happiest customer,{" "}
              <span className="whitespace-nowrap text-accent">
                on camera
                <span
                  className="rec-dot ml-[0.08em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-accent align-[0.62em]"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="mt-5 text-[16px] italic text-cream/85 md:text-[18px]">
              (They&rsquo;ll enjoy it more than they expect. We make sure of that.)
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href={site.bookingUrl} onDark>
                Book a 15-minute call
              </Button>
              <Button href="/case-studies" variant="cream" onDark>
                See the work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="showreel" className="px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
            <p className="text-[1.6rem] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[2.25rem]">
              We turn one customer interview into a case study film and a full kit of assets for your
              marketing and sales teams.
            </p>
            <div>
              <p className="text-[17px] leading-[1.65] text-muted">
                We look after your customer, too: briefing, scheduling and sign-off. You make one
                introduction.
              </p>
              {showPrices && (
                <p className="mt-4 inline-block rounded-full border-2 border-dark px-3 py-1 text-[13px] font-semibold">
                  From {formatPrice(from)} per case study + VAT
                  <Check note="prices" />
                </p>
              )}
            </div>
          </div>

          <VideoPlayer
            youtubeId={site.showreel.youtubeId}
            start={site.showreel.start}
            title="Chandler Media showreel"
            poster={site.showreel.poster}
            viewfinder
            label="Showreel"
          />
          <p className="flex justify-between pt-4 text-[14px] font-semibold">
            <span>Our showreel</span>
            <Link
              href="/case-studies"
              className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
            >
              All case studies →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
