import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    num: "01",
    title: "Plan the story",
    desc: "We pick the right customer, agree the narrative and handle all the scheduling and prep,so the day runs smoothly.",
  },
  {
    num: "02",
    title: "Film the interview",
    desc: "A calm, professional shoot, on-site or remote, that gets the best out of your customer in a single session.",
  },
  {
    num: "03",
    title: "Repurpose & deliver",
    desc: "One interview becomes a full toolkit of film, clips, copy and graphics,delivered ready to publish.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-cream py-20 md:py-28 px-8 md:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[720px] mb-16">
          <ScrollReveal>
            <div className="mb-6">
              <div className="w-8 h-[2px] bg-accent mb-5" />
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                How It Works
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger={1}>
            <h2 className="text-[1.75rem] sm:text-[2.1rem] md:text-[2.5rem] font-bold leading-[1.15] tracking-[-0.025em] text-foreground">
              A simple, repeatable process.
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <ScrollReveal key={step.num} stagger={i + 1}>
              <div>
                <div className="border-t-2 border-accent mb-7" />
                <span className="font-mono text-[11px] tracking-[0.15em] text-accent block mb-4">
                  [ {step.num} ]
                </span>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.8] text-muted">
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
