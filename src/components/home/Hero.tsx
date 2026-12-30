import { isLive, site } from "@/lib/site";
import Button from "../Button";
import Deck from "./Deck";

/* The headline and main buttons, with the fanned deck of films underneath. */
export default function Hero() {
  return (
    <section className="overflow-hidden pb-6 pt-24 md:pt-32">
      <div className="mx-auto max-w-[1160px] px-6 text-center">
        <h1 className="display text-[2.4rem] sm:text-[3rem] md:text-[3.6rem] lg:text-[4.4rem]">
          Your happiest customer, on camera.{" "}
          <span className="text-dim md:block">Proof your buyers actually believe.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[620px] text-balance text-[17px] leading-[1.55] text-muted md:text-[19px]">
          We turn one customer interview into a hero film and a full kit of sales and marketing assets. We
          handle your customer from first brief to final sign&#8209;off.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button href={site.bookingUrl}>Book a 15-minute call</Button>
          {isLive("/case-studies") && (
            <Button href="/case-studies" variant="ghost" className="max-md:hidden">
              See the work
            </Button>
          )}
        </div>
      </div>
      <div className="mt-9 md:mt-11">
        <Deck items={site.deck} />
      </div>
    </section>
  );
}
