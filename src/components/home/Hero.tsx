import { site } from "@/lib/site";
import Button from "../Button";
import VideoPlayer from "../VideoPlayer";

export default function Hero() {
  return (
    <section className="grid-bg px-6 pb-16 pt-36 md:px-12 md:pb-20 md:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <p className="mono-label inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.02] py-1.5 pl-2.5 pr-3.5">
          <span className="live-dot" aria-hidden="true" />
          Case study films
          <span className="hidden sm:inline">
            <span aria-hidden="true">· </span>Fintech, financial services &amp; B2B tech
          </span>
        </p>

        <h1 className="display mt-7 max-w-[960px] text-[2.75rem] sm:text-[4rem] md:text-[5.25rem]">
          Your happiest customer, on camera.{" "}
          <span className="text-dim">Proof your buyers actually believe.</span>
        </h1>

        <p className="mt-7 max-w-[560px] text-[17px] leading-[1.65] text-muted md:text-[19px]">
          We turn one customer interview into a hero film and a full kit of sales and marketing
          assets. We handle your customer from first brief to final sign-off.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href={site.bookingUrl}>Book a 15-minute call →</Button>
          <Button href="/case-studies" variant="ghost">
            See the work
          </Button>
        </div>

        <div className="glow-under mt-16 md:mt-20">
          <VideoPlayer
            youtubeId={site.showreel.youtubeId}
            start={site.showreel.start}
            title="Chandler Media showreel"
            poster={site.showreel.poster}
            loop={site.heroLoop || undefined}
            preload
            cta="Watch the showreel"
            meta="Lightspeed · Maven · Company Watch"
            aspect="aspect-video md:aspect-[2/1]"
          />
        </div>
      </div>
    </section>
  );
}
