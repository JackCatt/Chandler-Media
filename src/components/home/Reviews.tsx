import { reviews, site } from "@/lib/site";

/* The last thing on the homepage: what clients say, then the way to get in
   touch, on the same light panel as the closing section of the other pages. */
export default function Reviews() {
  const pill =
    "inline-flex h-13 items-center rounded-full px-7 text-[16px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark";
  return (
    <section aria-label="What our clients say" className="px-3 pt-10 md:px-5">
      <div className="rounded-[40px] bg-cream px-7 py-14 text-dark md:rounded-[56px] md:px-12 md:py-24">
        <ul className="mx-auto grid max-w-[1120px] gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          {reviews.map((r) => (
            <li key={r.name}>
              <figure>
                <blockquote className="text-pretty text-[1.3rem] font-medium leading-[1.4] tracking-[-0.015em] lg:text-[1.6rem] lg:leading-[1.36]">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-[17px] text-dark/75">{r.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3 md:mt-20">
          <a href={site.bookingUrl} className={`${pill} bg-dark text-text hover:bg-black`}>
            Book a 15-minute call
          </a>
          <a href={`mailto:${site.email}`} className={`${pill} bg-dark/10 hover:bg-dark/15`}>
            Email us
          </a>
        </div>
      </div>
    </section>
  );
}
