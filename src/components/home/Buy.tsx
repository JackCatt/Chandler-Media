import Link from "next/link";
import { formatPrice, isLive, plans, showPrices, site } from "@/lib/site";
import Button from "../Button";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";
import Check from "../Check";

export default function Buy() {
  return (
    <section className="bg-cream px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-[720px]">
          <SectionLabel scene="04">Ways to buy</SectionLabel>
          <h2 className="mb-6 display text-[1.7rem] sm:text-[2.15rem] md:text-[2.65rem]">
            Buy one. Or spread the cost across the year.
          </h2>
          <p className="text-[16px] leading-[1.75] text-muted">
            Every option includes the full kit. Programmes give you a steady flow of new stories and
            a lower price per case study<Check note="prices" />.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => {
            const dark = p.featured;
            return (
              <ScrollReveal key={p.id} stagger={i + 1}>
                <div
                  className={`flex h-full flex-col rounded-lg p-7 md:p-8 ${
                    dark
                      ? "bg-accent-strong text-cream md:-translate-y-3 shadow-[0_30px_60px_-30px_rgba(217,24,22,0.7)]"
                      : "border border-border-light bg-cream"
                  }`}
                >
                  <p className={`mb-1 font-mono text-[11px] uppercase tracking-[0.18em] ${dark ? "text-cream" : "text-accent-ink"}`}>
                    {p.kicker}
                  </p>
                  <h3 className="display mb-6 text-[1.35rem]">{p.name}</h3>
                  {showPrices && (<>
                  <p className="mb-1 flex items-baseline gap-2">
                    <span className="text-[2.6rem] font-bold tracking-[-0.03em] leading-none">
                      {formatPrice(p.price)}
                    </span>
                    <span className={`text-[14px] ${dark ? "text-cream" : "text-muted"}`}>+ VAT</span>
                  </p>
                  <p className={`mb-6 text-[14px] ${dark ? "text-cream" : "text-muted"}`}>
                    {p.films === 1
                      ? p.unit
                      : `${p.unit} · ${formatPrice(p.price)} a month for ${p.films} months`}
                  </p>
                  </>)}
                  <p className={`mb-5 text-[15px] leading-[1.65] ${dark ? "text-text-on-dark" : "text-foreground"}`}>
                    {p.summary}
                  </p>
                  <ul className={`mb-8 space-y-2 text-[14px] ${dark ? "text-cream" : "text-muted"}`}>
                    {p.points.filter((pt) => showPrices || !pt.includes("£")).map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className={`mt-[0.55em] h-1 w-3 shrink-0 ${dark ? "bg-cream" : "bg-accent"}`} aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={site.bookingUrl}
                    variant={dark ? "cream" : "ghost-light"}
                    className="mt-auto w-full"
                  >
                    {p.films === 1 ? "Start with one" : "Talk about a programme"}
                  </Button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {showPrices && (
        <div className="mt-10 grid gap-6 rounded-lg border border-border-light p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 md:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">The maths</p>
          <p className="text-[17px] leading-[1.6]">
            <strong className="font-semibold">One closed deal usually pays for it.</strong>{" "}
            <span className="text-muted">
              If your average contract is worth more than {formatPrice(plans[0].price)}, a case study
              only has to help win one to earn its keep. Everything after that is profit.
            </span>
          </p>
          {isLive("/pricing") && (
            <Link href="/pricing" className="whitespace-nowrap font-medium text-accent-ink hover:underline underline-offset-4">
              Pricing in detail →
            </Link>
          )}
        </div>
        )}
      </div>
    </section>
  );
}
