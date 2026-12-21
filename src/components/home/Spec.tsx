import { site } from "@/lib/site";
import Button from "../Button";
import Check from "../Check";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

// CHECK: the formats are a sensible default. Confirm or adjust each one.
const rows = [
  { item: "Hero film", format: "2–3 minutes, 16:9", use: "Website, sales decks, events" },
  { item: "Social cut-downs", format: "3–4 clips, vertical and square", use: "LinkedIn, paid social" },
  { item: "Sales snippets", format: "30–60 seconds", use: "Outbound email, proposals" },
  { item: "Stills and pull quotes", format: "Graded stills, quote cards", use: "Web pages, PR, slides" },
  { item: "Written case study", format: "Drafted from the interview", use: "Website, PDF, sales enablement" },
  { item: "Customer handling", format: "Brief, scheduling, approvals", use: "Off your plate entirely" },
];

const promises = ["Everything in the spec", "Your customer looked after", "Sign-off that suits compliance"];

/* The offer, laid out like a product spec: what ships with every case study. */
export default function Spec() {
  return (
    <section className="border-b border-line px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel scene="01">What ships</SectionLabel>
        <h2 className="display max-w-[760px] text-[2.25rem] sm:text-[2.75rem] md:text-[3rem]">
          One interview.{" "}
          <span className="text-dim">Every asset your team needs, specced and delivered.</span>
        </h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.7fr_1fr]">
          <ScrollReveal>
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">What ships with every case study</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="mono-label pb-3.5 font-normal">Deliverable</th>
                  <th scope="col" className="mono-label pb-3.5 font-normal">
                    Format<Check note="formats" />
                  </th>
                  <th scope="col" className="mono-label hidden pb-3.5 font-normal md:table-cell">Where it works</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.item} className="border-b border-line align-top">
                    <th scope="row" className="w-[42%] py-5 pr-4 font-medium md:w-[34%]">
                      <span className="mr-3.5 font-mono text-[12px] font-normal text-muted" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {r.item}
                    </th>
                    <td className="py-5 pr-4 text-muted">
                      {r.format}
                      <span className="mt-1 block text-[14px] text-muted md:hidden">{r.use}</span>
                    </td>
                    <td className="hidden py-5 text-muted md:table-cell">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollReveal>

          <ScrollReveal stagger={2} className="rounded-[14px] border border-line-strong bg-[linear-gradient(180deg,var(--surface-2),var(--surface))] p-7 lg:sticky lg:top-24">
            <p className="mono-label">Every case study</p>
            <p className="mt-3 text-[1.6rem] font-medium leading-tight tracking-[-0.03em]">
              The full kit, from one conversation.
            </p>
            <ul className="my-6 space-y-3 text-[14px] text-muted">
              {promises.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-text" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <Button href={site.bookingUrl} className="w-full">
              Book a 15-minute call
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
