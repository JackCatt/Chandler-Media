import { site } from "@/lib/site";

/* The closing call to action: one light panel on an otherwise dark page. */
export default function CTABand({
  title = "One closed deal usually pays for it.",
  text = "Book a 15-minute call. We\u2019ll tell you whether your customer\u2019s story would make a strong case study, and exactly what it would take.",
}: {
  title?: string;
  text?: string;
}) {
  const pill =
    "inline-flex h-13 items-center rounded-full px-7 text-[16px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark";
  return (
    <section className="px-3 pt-10 md:px-5">
      <div className="rounded-[40px] bg-cream px-6 py-20 text-center text-dark md:rounded-[56px] md:py-28">
        <h2 className="display mx-auto max-w-[820px] text-[2.5rem] sm:text-[3.25rem] md:text-[4.25rem]">{title}</h2>
        <p className="mx-auto mb-9 mt-5 max-w-[560px] text-[17px] leading-[1.55] text-dark/75 md:text-[19px]">{text}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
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
