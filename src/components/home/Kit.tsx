import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

/* "What you get", laid out like a shot list. */
const kit = [
  {
    title: "Hero film",
    spec: "2–3 min",
    desc: "The full story, start to finish. For your website, events and the top of the sales deck.",
  },
  {
    title: "Social cut-downs",
    spec: "× 3–4",
    desc: "Short, subtitled clips sized for LinkedIn and the other feeds your buyers scroll.",
  },
  {
    title: "Sales snippets",
    spec: "30–60 sec",
    desc: "Bite-size proof your sales team can drop into emails, decks and follow-ups.",
  },
  {
    title: "Stills and pull quotes",
    spec: "Set",
    desc: "Frames from the shoot and your customer's best lines, ready for social, web and slides.",
  },
  {
    title: "Written case study",
    spec: "Draft",
    desc: "Written up from the interview, so you're editing, not staring at a blank page.",
  },
  {
    title: "Your customer, handled",
    spec: "Included",
    desc: "We brief them, book them and take them through approvals. You make one introduction.",
  },
];

export default function Kit() {
  return (
    <section className="bg-white-section px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionLabel scene="01">What you get</SectionLabel>
          <h2 className="mb-6 text-[2rem] sm:text-[2.4rem] md:text-[2.8rem] font-bold leading-[1.08] tracking-[-0.03em]">
            One interview. Everything your team needs.
          </h2>
          <p className="max-w-[420px] text-[16px] leading-[1.75] text-muted">
            Every case study comes with the full kit. No add-ons, no surprise invoices. Just a
            folder of finished assets that marketing and sales will actually use.
          </p>
        </div>

        <div>
          <div className="mb-2 flex justify-between border-b-2 border-foreground pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>Shot list</span>
            <span aria-hidden="true">Every case study</span>
          </div>
          <ol>
            {kit.map((item, i) => (
              <ScrollReveal
                as="li"
                key={item.title}
                stagger={(i % 3) + 1}
                className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-border-light py-6 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-x-5"
              >
                <span
                  className="mt-1 flex h-5 w-5 items-center justify-center rounded-[3px] bg-accent-strong text-white"
                  aria-hidden="true"
                >
                  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                    <path d="M1 4.5L4 7.5L10 1" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <div>
                  <h3 className="mb-1.5 text-[17px] font-semibold">{item.title}</h3>
                  <p className="max-w-[440px] text-[15px] leading-[1.7] text-muted">{item.desc}</p>
                </div>
                <span className="col-start-2 mt-3 font-mono text-[12px] tracking-[0.08em] text-accent-ink sm:col-start-3 sm:mt-1 sm:text-right">
                  {item.spec}
                </span>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
