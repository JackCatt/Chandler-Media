import Check from "../Check";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

// CHECK: the formats are a sensible default. Confirm or adjust each one.
const rows = [
  { item: "Hero film", format: "2–3 minutes, 16:9", icon: "M4 6h11v12H4zM15 10l5-3v10l-5-3" },
  { item: "Social cut-downs", format: "3–4 clips, vertical and square", icon: "M8 3h8v18H8zM11 18h2" },
  { item: "Sales snippets", format: "30–60 seconds, for emails and decks", icon: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { item: "Stills and pull quotes", format: "Graded stills, quote cards", icon: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01" },
  { item: "Written case study", format: "Drafted from the interview", icon: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3" },
  { item: "Customer handling", format: "Briefing, scheduling and approvals", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c0-4 3-6 7-6s7 2 7 6" },
];

/* The offer: what comes with every case study, as a set of soft rows. */
export default function Spec() {
  return (
    <section id="kit" className="scroll-mt-20 px-4 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="px-2 md:px-0">
          <SectionLabel>
            With every case study
            <Check note="formats" />
          </SectionLabel>
          <h2 className="display max-w-[760px] text-[2.25rem] sm:text-[2.75rem] md:text-[3.5rem]">
            One interview. <span className="text-dim">Everything your team needs.</span>
          </h2>
        </div>
        <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((r, i) => (
            <ScrollReveal as="li" key={r.item} stagger={i + 1} className="glass flex items-center gap-4 p-5 md:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream text-dark" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={r.icon} />
                </svg>
              </span>
              <div>
                <h3 className="text-[1.2rem] font-medium leading-tight tracking-[-0.02em]">{r.item}</h3>
                <p className="mt-1 text-[15px] leading-snug text-muted">{r.format}</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
