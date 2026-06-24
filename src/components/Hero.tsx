import ScrollReveal from "./ScrollReveal";
import LogoMarquee from "./LogoMarquee";

export default function Hero() {
  return (
    <section className="dark-section text-text-on-dark">
      <div className="mx-auto max-w-[1200px] px-8 md:px-12 pt-28 pb-12 md:pt-36 md:pb-16">
        <ScrollReveal>
          <div className="mb-8">
            <div className="w-8 h-[2px] bg-accent mb-5" />
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-dark">
              Outsourced Video Content
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-[55%_45%] gap-8 md:gap-12 items-start">
          <div>
            <ScrollReveal stagger={1}>
              <h1 className="text-[2.5rem] sm:text-[3.2rem] md:text-[3.6rem] lg:text-[4rem] font-bold leading-[1.08] tracking-[-0.025em] text-text-on-dark mb-8">
                Turn your best customers into your best salespeople.
              </h1>
            </ScrollReveal>

            <ScrollReveal stagger={2}>
              <p className="text-[15px] md:text-base leading-[1.75] text-muted-dark max-w-[480px] mb-10">
                The outsourced video content team for financial, fintech and
                technology brands,turning customer success and expertise into
                content that builds trust and wins clients.
              </p>
            </ScrollReveal>

            <ScrollReveal stagger={3}>
              <div className="flex items-center gap-5">
                <a
                  href="mailto:katie@chandlermedia.co.uk?subject=Booking%20a%20call%20with%20Chandler%20Media"
                  className="inline-flex items-center px-6 py-3 text-[13px] font-semibold text-white bg-accent rounded hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.97] transition-[background-color,transform] duration-200"
                >
                  Book a call
                </a>
                <span className="font-mono text-[11px] tracking-[0.08em] text-muted-dark">
                  [ no retainers to start ]
                </span>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal stagger={2}>
            <div className="relative w-full aspect-[4/3] border border-border-dark rounded-lg overflow-hidden">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/BzWvN3N8Yjg?autoplay=1&mute=1&loop=1&playlist=BzWvN3N8Yjg&controls=0&showinfo=0&rel=0&start=11&modestbranding=1"
                title="Chandler Media Showreel"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="py-8">
          <div className="mx-auto max-w-[1200px] px-8 md:px-12 mb-6">
            <ScrollReveal stagger={5}>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-on-dark/30">
                Trusted by global financial and technology brands.
              </p>
            </ScrollReveal>
          </div>
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}
