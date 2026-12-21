import { site } from "@/lib/site";
import Button from "./Button";

export default function CTABand({
  label = "Action",
  title = "Got a happy customer? Let\u2019s get them on camera.",
  text = "Book a 15-minute call. We\u2019ll tell you whether their story would make a strong case study, and exactly what it would take.",
}: {
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="pt-3 md:pt-5">
     <div className="panel relative bg-accent-strong px-6 md:px-12 py-20 md:py-28 text-cream">
      {/* Clapperboard stripes */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-[repeating-linear-gradient(-45deg,#17161B_0_14px,transparent_14px_28px)] opacity-90"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="mb-5 text-[15px] font-semibold text-cream">
            {label}
          </p>
          <h2 className="display text-[3.25rem] sm:text-[4.5rem] md:text-[5.5rem]">
            {title}
          </h2>
        </div>
        <div>
          <p className="mb-7 text-[17px] leading-[1.65] text-cream">{text}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={site.bookingUrl} variant="cream">
              Book a 15-minute call
            </Button>
            <a href={`mailto:${site.email}`} className="text-[15px] font-medium underline underline-offset-4 decoration-cream/50 hover:decoration-cream">
              Or email us
            </a>
          </div>
        </div>
      </div>
     </div>
    </section>
  );
}
