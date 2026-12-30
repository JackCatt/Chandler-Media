import { reviews, site } from "@/lib/site";
import Button from "../Button";
import ScrollReveal from "../ScrollReveal";

/* The last thing on the homepage: each review in full, in large quiet type,
   with its best phrases lit up. Then the way to get in touch. */
export default function Reviews() {
  return (
    <section aria-label="What our clients say" className="px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        {reviews.map((r, i) => {
          const parts = r.quote.split(new RegExp(`(${r.highlights.join("|")})`));
          return (
            <ScrollReveal key={r.name} className={`max-w-[1040px] ${i % 2 ? "md:ml-auto" : ""} ${i ? "mt-16 md:mt-24" : ""}`}>
              <figure>
                <blockquote className="text-pretty text-[1.55rem] font-medium leading-[1.28] tracking-[-0.025em] text-[#857B74] md:text-[2.5rem] md:leading-[1.2]">
                  {parts.map((p, n) =>
                    r.highlights.includes(p) ? (
                      <span key={n} className="text-text">
                        {p}
                      </span>
                    ) : (
                      p
                    ),
                  )}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 text-[17px] md:text-[19px]">
                  <span className="h-px w-10 bg-accent" aria-hidden="true" />
                  {r.name}
                </figcaption>
              </figure>
            </ScrollReveal>
          );
        })}
        <div className="mt-16 flex flex-wrap items-center gap-3 md:mt-24">
          <Button href={site.bookingUrl}>Book a 15-minute call</Button>
          <Button href={`mailto:${site.email}`} variant="ghost">
            Email us
          </Button>
        </div>
      </div>
    </section>
  );
}
