import Check from "../Check";
import { showDrafts } from "@/lib/site";

// CHECK: replace with a real, approved quote from a client.
const testimonial = {
  quote: "A client testimonial goes here. Ideally about how easy it was, and what the film did for their pipeline.",
  name: "Name Surname",
  role: "Head of Marketing, Company",
  // CHECK: set to true once the quote above is real and approved.
  confirmed: false,
};

export default function Testimonial() {
  // A placeholder quote never appears on the live site.
  if (!testimonial.confirmed && !showDrafts) return null;
  return (
    <section className="bg-cream px-6 md:px-12 py-20 md:py-28">
      <figure className="mx-auto max-w-[980px]">
        <span className="mb-4 block font-serif text-[6rem] leading-[0.6] text-accent" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="text-[1.75rem] sm:text-[2.2rem] md:text-[2.75rem] font-semibold leading-[1.2] tracking-[-0.025em]">
          {testimonial.quote}
          {!testimonial.confirmed && <Check note="real quote" />}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <span className="h-[2px] w-8 bg-accent" aria-hidden="true" />
          <span className="text-[15px]">
            <span className="font-semibold">{testimonial.name}</span>
            <span className="text-muted">, {testimonial.role}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
