import ScrollReveal from "./ScrollReveal";

export default function Problem() {
  return (
    <section className="bg-cream py-20 md:py-28 px-8 md:px-12">
      <div className="mx-auto max-w-[720px] text-center">
        <ScrollReveal>
          <div className="mb-6 flex flex-col items-center">
            <div className="w-8 h-[2px] bg-accent mb-5" />
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              The Problem
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={1}>
          <h2 className="text-[1.75rem] sm:text-[2.1rem] md:text-[2.5rem] font-bold leading-[1.15] tracking-[-0.025em] text-foreground mb-8">
            You&rsquo;re not short on expertise, you&rsquo;re short on time
            to turn it into content.
          </h2>
        </ScrollReveal>

        <ScrollReveal stagger={2}>
          <p className="text-[15px] md:text-base leading-[1.8] text-muted">
            Your customers have stories worth telling and your team knows the
            market better than anyone. But producing it consistently,booking
            interviews, filming, editing, repurposing,never reaches the top
            of the list. We make that someone else&rsquo;s job.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
