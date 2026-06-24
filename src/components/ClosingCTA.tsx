import ScrollReveal from "./ScrollReveal";

export default function ClosingCTA() {
  return (
    <section id="contact" className="bg-cream py-24 md:py-32 px-8 md:px-12">
      <div className="mx-auto max-w-[800px] text-center">
        <ScrollReveal>
          <h2 className="text-[1.8rem] sm:text-[2.4rem] md:text-[3rem] font-bold leading-[1.12] tracking-[-0.025em] text-foreground mb-10">
            Looking for a long-term video partner, not another production
            company?
          </h2>
        </ScrollReveal>

        <ScrollReveal stagger={1}>
          {/* PLACEHOLDER: Replace with Calendly/Cal.com embed or mailto link */}
          <a
            href="mailto:katie@chandlermedia.co.uk?subject=Booking%20a%20call%20with%20Chandler%20Media"
            className="inline-flex items-center px-6 py-3 text-[13px] font-semibold text-white bg-accent rounded hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.97] transition-[background-color,transform] duration-200"
          >
            Book a call
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
