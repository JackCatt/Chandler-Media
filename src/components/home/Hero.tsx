import Image from "next/image";
import { site } from "@/lib/site";
import Button from "../Button";
import PhotoBlur from "../PhotoBlur";
import Deck from "./Deck";

/* Three ideas to compare. Keep the one Jack picks and delete the others,
   along with src/app/ideas. */
export default function Hero({ idea = "deck" }: { idea?: "deck" | "split" | "cream" }) {
  if (idea === "split") return <Split />;
  if (idea === "cream") return <Cream />;
  return (
    <section className="overflow-hidden pb-16 pt-24 md:pt-32">
      <div className="mx-auto max-w-[1160px] px-6 text-center">
        <Headline className="text-[2.4rem] sm:text-[3rem] md:text-[3.6rem] lg:text-[4.4rem]" />
        <Intro className="mx-auto mt-5 text-muted" />
        <Actions className="mt-7 justify-center" />
      </div>
      <div className="mt-9 md:mt-11">
        <Deck items={site.deck} />
      </div>
    </section>
  );
}

function Split() {
  const [front, left, , right] = site.deck;
  return (
    <section className="overflow-hidden px-6 pb-16 pt-28 md:px-12 md:pt-40">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Headline className="text-[2.75rem] sm:text-[3.75rem] md:text-[4.5rem]" twoLines={false} />
          <Intro className="mt-6 text-muted" />
          <Actions className="mt-8" />
        </div>
        <div className="relative mx-auto aspect-[1/1.12] w-full max-w-[480px]">
          {[
            { item: left, cls: "-left-[14%] top-[6%] w-[58%] -rotate-[10deg] brightness-[0.55]" },
            { item: right, cls: "-right-[14%] top-[6%] w-[58%] rotate-[10deg] brightness-[0.55]" },
            { item: front, cls: "left-[14%] top-0 w-[72%]" },
          ].map(({ item, cls }) => (
            <div key={item.still} className={`absolute aspect-[0.704] overflow-hidden rounded-[40px] ${cls}`}>
              <Image src={item.still} alt="" fill sizes="900px" className="object-cover" style={{ objectPosition: item.position }} />
              <PhotoBlur src={item.still} position={item.position} sizes="900px" />
              <div className="absolute inset-x-4 bottom-9 text-center">
                <p className="text-[1.6rem] font-medium leading-tight tracking-[-0.02em]">{item.name}</p>
                <p className="mt-1 text-[16px]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cream() {
  return (
    <section className="bg-cream px-3 pb-3 pt-28 text-dark md:px-5 md:pb-5 md:pt-36">
      <div className="mx-auto mb-12 max-w-[1160px] px-3 text-center">
        <Headline className="text-[2.4rem] sm:text-[3rem] md:text-[3.6rem] lg:text-[4.4rem]" second="text-dark/55" />
        <Intro className="mx-auto mt-5 text-dark/75" />
        <div className="mt-7 flex justify-center">
          <a href={site.bookingUrl} className="inline-flex h-13 items-center rounded-full bg-dark px-7 font-medium text-text hover:bg-black">
            Book a 15-minute call
          </a>
        </div>
      </div>
      <div className="overflow-hidden rounded-[40px] bg-bg bg-[radial-gradient(75%_75%_at_100%_100%,rgba(160,104,40,0.62),rgba(104,56,28,0.3)_45%,transparent_75%)] pb-10 pt-14 text-text md:rounded-[56px]">
        <Deck items={site.deck} />
      </div>
    </section>
  );
}

function Headline({ className, second = "text-dim", twoLines = true }: { className: string; second?: string; twoLines?: boolean }) {
  return (
    <h1 className={`display ${className}`}>
      Your happiest customer, on camera. <span className={`${second} ${twoLines ? "md:block" : ""}`}>Proof your buyers actually believe.</span>
    </h1>
  );
}

function Intro({ className }: { className: string }) {
  return (
    <p className={`max-w-[620px] text-balance text-[17px] leading-[1.55] md:text-[19px] ${className}`}>
      We turn one customer interview into a hero film and a full kit of sales and marketing assets. We
      handle your customer from first brief to final sign&#8209;off.
    </p>
  );
}

function Actions({ className }: { className: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Button href={site.bookingUrl}>Book a 15-minute call</Button>
      <Button href="/case-studies" variant="ghost" className="max-md:hidden">
        See the work
      </Button>
    </div>
  );
}
