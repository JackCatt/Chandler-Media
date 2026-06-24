import ScrollReveal from "./ScrollReveal";

const deliverables = [
  {
    num: "01",
    title: "Hero case study film",
    desc: "A polished 2–3 minute customer story film, built around a clear, persuasive narrative.",
  },
  {
    num: "02",
    title: "4–8 social clips",
    desc: "Short, subtitled cut-downs formatted for LinkedIn and the feeds your buyers actually scroll.",
  },
  {
    num: "03",
    title: "Website case study copy",
    desc: "A written case study, ready to publish, that mirrors the film and ranks on your site.",
  },
  {
    num: "04",
    title: "Quote graphics",
    desc: "Designed pull-quote stills for social, decks and email,on brand and ready to share.",
  },
  {
    num: "05",
    title: "Photography pack",
    desc: "Stills captured on the shoot day for your website, press and sales materials.",
  },
  {
    num: "06",
    title: "Sales enablement assets",
    desc: "Story-led material your sales team can send to move live deals forward with proof.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="bg-white-section py-20 md:py-28 px-8 md:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[720px] mb-16">
          <ScrollReveal>
            <div className="mb-6">
              <div className="w-8 h-[2px] bg-accent mb-5" />
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                What You Get
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger={1}>
            <h2 className="text-[1.75rem] sm:text-[2.1rem] md:text-[2.5rem] font-bold leading-[1.15] tracking-[-0.025em] text-foreground mb-6">
              One interview. A complete content toolkit.
            </h2>
          </ScrollReveal>

          <ScrollReveal stagger={2}>
            <p className="text-[15px] md:text-base leading-[1.8] text-muted">
              Every customer story is repurposed into a full set of assets your
              marketing and sales teams can use everywhere.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {deliverables.map((item, i) => (
            <ScrollReveal key={item.num} stagger={(i % 3) + 1}>
              <div className="group p-7 rounded-lg border border-border-light hover:border-foreground/15 transition-[border-color] duration-300">
                <span className="font-mono text-[11px] tracking-[0.15em] text-accent block mb-4">
                  [ {item.num} ]
                </span>
                <h3 className="text-[15px] font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.7] text-muted">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
