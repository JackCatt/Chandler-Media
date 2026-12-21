import { showDrafts } from "@/lib/site";
import Check from "../Check";
import SectionLabel from "../SectionLabel";
import WhyTabs, { type Reason } from "./WhyTabs";

const reasons: (Reason & { draftOnly?: boolean })[] = [
  {
    title: "Built for finance and tech",
    text: "Fintech, financial services and B2B software is all we film. We know the language, so your customer doesn't spend the interview explaining the basics, and the film doesn't need a glossary.",
    image: "/stills/company-watch.jpg",
  },
  {
    title: "Sign-off that suits compliance",
    text: "You and your customer approve every cut before anything goes out. Your compliance or legal team can review at each stage, and we keep all the feedback in one place.",
    image: "/stills/maven.jpg",
    draft: <Check note="confirm approval rounds" />,
  },
  {
    title: "We handle your customer",
    text: "We brief them, schedule around their diary and run their approvals. You make one introduction, and we look after the rest.",
    image: "/stills/lightspeed.jpg",
  },
  {
    title: "One interview, the full kit",
    text: "A hero film, social cut-downs, sales snippets, stills, pull quotes and a written case study. Everything your marketing and sales teams need, from a single shoot.",
    image: "/stills/showreel.jpg",
  },
  {
    title: "Spread the cost",
    text: "Buy one case study, or run a programme of six or twelve and pay monthly. A steady stream of proof, without one big invoice.",
    image: "/case-studies/lightspeed.jpg",
  },
  {
    title: "Quick turnaround",
    text: "Typically three to four weeks from interview to final files, so the story is still fresh when it lands.",
    image: "/case-studies/company-watch.jpg",
    draft: <Check note="confirm turnaround" />,
    draftOnly: true,
  },
];

export default function Why() {
  const list = reasons.filter((r) => showDrafts || !r.draftOnly);
  return (
    <section className="px-0 pb-20 md:pb-28">
      <div className="panel bg-[#FBE4E0] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel>Why Chandler</SectionLabel>
          <h2 className="display mb-12 max-w-[760px] text-[1.7rem] sm:text-[2.15rem] md:mb-16 md:text-[2.95rem]">
            Less hassle. More proof.
          </h2>
          <WhyTabs reasons={list.map(({ title, text, image, draft }) => ({ title, text, image, draft }))} />
        </div>
      </div>
    </section>
  );
}
