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
    <section className="border-t border-line px-6 py-24 md:px-12 md:py-32">
      <figure className="mx-auto max-w-[900px]">
        <blockquote className="display text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem]">
          &ldquo;{testimonial.quote}&rdquo;
          {!testimonial.confirmed && <Check note="real quote" />}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-3 text-[15px]">
          <span className="live-dot" aria-hidden="true" />
          <span>
            <span className="font-medium">{testimonial.name}</span>
            <span className="text-muted">, {testimonial.role}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
