import { site } from "@/lib/site";
import Button from "./Button";

/* The closing call to action: centred, with a soft red glow behind it. */
export default function CTABand({
  title = "One closed deal usually pays for it.",
  text = "Book a 15-minute call. We\u2019ll tell you whether your customer\u2019s story would make a strong case study, and exactly what it would take.",
}: {
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-line px-6 py-28 text-center md:px-12 md:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-[40%] -z-10 h-[400px] w-[800px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(245,27,26,0.16),transparent_65%)]"
        aria-hidden="true"
      />
      <h2 className="display mx-auto max-w-[820px] text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem]">{title}</h2>
      <p className="mx-auto mb-9 mt-6 max-w-[560px] text-[17px] leading-[1.65] text-muted md:text-[19px]">{text}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button href={site.bookingUrl}>Book a 15-minute call →</Button>
        <Button href={`mailto:${site.email}`} variant="ghost">
          Email us
        </Button>
      </div>
    </section>
  );
}
