import type { Metadata } from "next";
import Image from "next/image";
import ApprovalMockup from "@/components/ApprovalMockup";
import CTABand from "@/components/CTABand";
import Check from "@/components/Check";
import PageHeader from "@/components/PageHeader";
import PhotoBlur from "@/components/PhotoBlur";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How a Chandler Media case study film gets made, from the first call to the final files: what we do, what happens on the shoot day, and what we need from you.",
  alternates: { canonical: "/how-it-works" },
};

/* The wording follows the client guide, "Your case study, start to finish". */

const phases = [
  { href: "#before", name: "Before", title: "Plan it", desc: "A call, the questions, and a date in the diary.", still: "skyline", position: "50% 50%" },
  { href: "#shoot", name: "On the day", title: "Film it", desc: "Interview, product and b-roll, all in one visit.", still: "on-set", position: "50% 15%" },
  { href: "#after", name: "After", title: "Finish it", desc: "First draft within two weeks, then your notes.", still: "sign-off", position: "50% 35%" },
];

type Owner = "You" | "Us" | "Together";

const before: { title: string; desc: string; owner: Owner }[] = [
  { title: "Discovery call", owner: "Together", desc: "Thirty minutes to agree what the film is for, where it will live and who it’s speaking to. We write it all down." },
  { title: "Draft the questions", owner: "You", desc: "Nobody knows your customer or your product better than you. We’re happy to help, then you send them on so there are no surprises." },
  { title: "Choose who asks them", owner: "You", desc: "Ideally someone from your team, off camera. Your customer relaxes when they’re talking to a familiar face." },
  { title: "Sort the location", owner: "You", desc: "Check your customer is happy to have us in, and has a quieter spot for the interview. It doesn’t need to be silent." },
  { title: "Send us your brand assets", owner: "You", desc: "Vector logo, fonts, colours and any product imagery, before the shoot." },
];

const wear = {
  yes: [
    { name: "Navy", style: { background: "#26324a" } },
    { name: "Charcoal", style: { background: "#45464a" } },
    { name: "Stone", style: { background: "#b9ab97" } },
  ],
  no: [
    { name: "Fine stripes", className: "swatch-stripe" },
    { name: "Small checks", className: "swatch-check" },
    { name: "Busy prints", className: "swatch-print" },
  ],
};

const scenes = [
  { title: "The interview", desc: "Two cameras, one relaxed conversation. They talk to the person next to the camera, never down the lens.", still: "interview", position: "68% 50%", alt: "A customer being interviewed in front of warm, softly lit shelves" },
  { title: "The product", desc: "Shown where it’s really used, by the people who use it.", still: "till", position: "50% 50%", alt: "A hand tapping an order into a restaurant till screen" },
  { title: "The b-roll", desc: "Hands, movement, a room at work. The best of it is usually the thing nobody staged.", still: "event", position: "50% 50%", alt: "Guests deep in conversation at a busy event" },
];

/* Hours are used for the widths, so the blocks are to scale. */
const day = [
  { time: "09:00", hours: 1, title: "Set up", desc: "We look at the light and pick the spot." },
  { time: "10:00", hours: 1, title: "Interview", desc: "An hour each. Two voices often work better than one." },
  { time: "11:00", hours: 2, title: "Product and screens", desc: "Your product in use, plus any demo we agreed beforehand." },
  { time: "13:00", hours: 2, title: "B-roll and stills", desc: "The space, the team and a set of photographs. Wrapped by mid-afternoon." },
];

const after: { title: string; desc: string; owner: Owner; when?: string }[] = [
  { title: "First draft", owner: "Us", when: "Within two weeks", desc: "Not a rough cut. It arrives graded, with music, subtitles and graphics in place." },
  { title: "Your notes", owner: "You", when: "One combined round", desc: "Gather everyone’s thoughts and send them together. It’s far quicker." },
  { title: "Second draft", owner: "Us", when: "A final look", desc: "Your notes are in. You check it over and sign it off." },
  { title: "Vertical cuts", owner: "Together", when: "Once it’s signed off", desc: "You pick the moments you want to highlight. We cut the reels and send the final files." },
];

const needs = [
  { title: "Someone to interview", desc: "Up to an hour each. Whoever knows or uses the product best." },
  { title: "Access and a quiet room", desc: "The spaces we agreed, and the calmest hour of the day." },
  { title: "Everyone’s consent", desc: "Including anyone who might be in the background. We can supply release forms." },
  { title: "Your brand assets", desc: "Logo, fonts and colours, ahead of the shoot." },
  { title: "One set of notes", desc: "Combined from your whole team, for each draft." },
  { title: "Sign-off before sharing", desc: "In writing, before any footage or draft goes public." },
];

const src = (name: string) => `/stills/process/${name}.jpg`;
const h2 = "display text-[2.25rem] sm:text-[2.75rem] md:text-[3.5rem]";
const h3 = "text-[1.25rem] font-medium leading-tight tracking-[-0.02em]";
const body = "text-pretty text-[15px] leading-[1.5] text-muted";
const section = "scroll-mt-20 px-4 py-14 md:px-12 md:py-20";
// Bigger than the cards themselves: the wide stills are cropped, so more of the file is needed.
const cardSizes = "(min-width: 768px) 900px, 130vw";

function OwnerTag({ owner }: { owner: Owner }) {
  const look = owner === "You" ? "bg-cream text-dark" : "bg-surface-2 text-text";
  return <span className={`inline-flex h-7 shrink-0 items-center rounded-full px-3 text-[13px] font-medium ${look}`}>{owner}</span>;
}

function Still({ name, alt = "", position, sizes }: { name: string; alt?: string; position?: string; sizes: string }) {
  return <Image src={src(name)} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />;
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        label="How it works"
        title={<>Your case study, <span className="text-dim">start to finish.</span></>}
        intro="What we do, what happens on the day, and where we’ll need something from you."
        compact
      />

      {/* The three phases, as links down the page */}
      <section aria-label="The three phases" className="px-4 pb-14 md:px-12 md:pb-20">
        <ol className="mx-auto grid max-w-[1200px] gap-3 md:grid-cols-3 md:gap-4">
          {phases.map((p, i) => (
            <li key={p.href}>
              <a
                href={p.href}
                className="grow-card relative block aspect-square overflow-hidden rounded-[32px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:aspect-[2/3] lg:aspect-[4/5]"
              >
                <Still name={p.still} position={p.position} sizes={cardSizes} />
                <PhotoBlur src={src(p.still)} position={p.position} sizes={cardSizes} />
                <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[17px] font-medium text-bg" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="absolute inset-x-0 bottom-0 block p-6">
                  <span className="block text-[15px] text-text/80">{p.name}</span>
                  <span className="display mt-1 block text-[2rem]">{p.title}</span>
                  <span className="mt-2 block text-[15px] leading-snug text-text/85">{p.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* 1. Before */}
      <section id="before" className={section}>
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="px-2 md:px-0 lg:sticky lg:top-32 lg:self-start">
            <SectionLabel>1. Before the shoot</SectionLabel>
            <h2 className={h2}>
              Good films are <span className="text-dim">decided early.</span>
            </h2>
            <p className="mt-5 max-w-[460px] text-[17px] leading-[1.55] text-muted">
              We agree what you want to show, what you want it to say, and who&rsquo;s going to be on camera.
              <Check note="the homepage says we brief and book the customer; the guide asks the client to" />
            </p>
          </div>
          <ol className="grid gap-3">
            {before.map((s) => (
              <ScrollReveal as="li" key={s.title} className="glass p-5 md:p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className={h3}>{s.title}</h3>
                  <OwnerTag owner={s.owner} />
                </div>
                <p className={`mt-2 max-w-[520px] ${body}`}>{s.desc}</p>
              </ScrollReveal>
            ))}
          </ol>
        </div>

        {/* What to wear */}
        <div className="mx-auto mt-4 max-w-[1200px] rounded-[32px] bg-cream p-6 text-dark md:mt-16 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-14">
            <div>
              <h3 className="display text-[1.9rem] md:text-[2.4rem]">What to wear on camera</h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.55] text-dark/75">
                A blazer, or anything with a collar and a pocket. The mic clips to one and the cable runs to the other,
                which is why dresses can be tricky.
              </p>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-[15px] font-medium">Works well: plain and neutral</p>
                <ul className="flex gap-3">
                  {wear.yes.map((w) => (
                    <li key={w.name} className="flex-1 text-[13px] text-dark/75">
                      <span className="mb-2 block aspect-square rounded-[20px]" style={w.style} aria-hidden="true" />
                      {w.name}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 text-[15px] font-medium">Best avoided: busy patterns</p>
                <ul className="flex gap-3">
                  {wear.no.map((w) => (
                    <li key={w.name} className="flex-1 text-[13px] text-dark/75">
                      <span className={`mb-2 block aspect-square rounded-[20px] ${w.className}`} aria-hidden="true" />
                      {w.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. On the day */}
      <section id="shoot" className={section}>
        <div className="mx-auto max-w-[1200px]">
          <div className="px-2 md:px-0">
            <SectionLabel>2. On the day</SectionLabel>
            <h2 className={`${h2} max-w-[900px]`}>
              Three scenes, one visit. <span className="text-dim lg:block">Their day carries on as normal.</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-3 md:gap-4">
            {scenes.map((s, i) => (
              <ScrollReveal as="li" key={s.title} stagger={i + 1}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                  <Still name={s.still} alt={s.alt} position={s.position} sizes={cardSizes} />
                </div>
                <h3 className={`mt-5 px-2 md:px-0 ${h3}`}>{s.title}</h3>
                <p className={`mb-5 mt-1.5 px-2 md:mb-0 md:px-0 ${body}`}>{s.desc}</p>
              </ScrollReveal>
            ))}
          </ul>

          {/* The shape of the day, to scale */}
          <div className="mt-12 md:mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-2 md:px-0">
              <h3 className="display text-[1.75rem] md:text-[2.25rem]">The shape of the day</h3>
              <p className="text-[15px] text-muted">
                An example. A crew of two, and we can start later if it suits.
                <Check note="half a day, or 9am to mid-afternoon?" />
              </p>
            </div>
            <ol className="mt-6 grid gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr_2fr]">
              {day.map((d) => {
                const main = d.title === "Interview";
                return (
                  <li
                    key={d.time}
                    className={`flex gap-5 rounded-[24px] p-5 lg:min-h-[230px] lg:flex-col lg:justify-between lg:gap-0 ${main ? "bg-cream text-dark" : "bg-surface"}`}
                  >
                    <p className="w-[72px] shrink-0 text-[1.5rem] font-medium leading-none tracking-[-0.03em] lg:w-auto lg:text-[1.75rem]">{d.time}</p>
                    <div>
                      <h4 className="text-[17px] font-medium leading-tight">{d.title}</h4>
                      <p className={`mt-1.5 max-w-[320px] text-[14px] leading-[1.45] ${main ? "text-dark/75" : "text-muted"}`}>{d.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* How it's framed */}
          <div className="mt-12 md:mt-20">
            <h3 className="display px-2 text-[1.75rem] md:px-0 md:text-[2.25rem]">Why we use two cameras</h3>
            <div className="mt-6 grid gap-x-4 gap-y-7 md:grid-cols-2">
              <figure className="md:col-span-2">
                <div className="relative aspect-[1294/726] overflow-hidden rounded-[20px] md:rounded-[28px]">
                  <Still name="wide-full" alt="Wide shot of an interview in a restaurant, with empty space to the left of the speaker" sizes="(min-width: 1200px) 1200px, 96vw" />
                  <span
                    className="absolute left-[4%] top-[34%] flex h-[24%] w-[36%] items-center justify-center rounded-[14px] border-2 border-dashed border-white/70 text-[13px] font-medium md:text-[17px]"
                    aria-hidden="true"
                  >
                    Room for titles
                  </span>
                </div>
                <figcaption className={`mt-3 px-2 md:px-0 ${body}`}>
                  <span className="text-text">Wide.</span> Space on one side, so names and titles have somewhere to sit.
                </figcaption>
              </figure>
              <figure>
                <div className="relative aspect-video overflow-hidden rounded-[20px] md:rounded-[28px]">
                  <Still name="close" alt="Close-up of the same person mid-interview" sizes="(min-width: 768px) 590px, 96vw" />
                </div>
                <figcaption className={`mt-3 px-2 md:px-0 ${body}`}>
                  <span className="text-text">Close.</span> The same moment, nearer in. Cutting between the two keeps it moving.
                </figcaption>
              </figure>
              <figure>
                <div className="relative aspect-video overflow-hidden rounded-[20px] md:rounded-[28px]">
                  <Still name="vertical-frame" alt="The same wide shot with a tall phone-shaped frame marked around the speaker" sizes="(min-width: 768px) 590px, 96vw" />
                  <span
                    className="absolute inset-y-[4%] left-[47%] aspect-[9/16] rounded-[14px] border-2 border-white shadow-[0_0_0_999px_rgba(10,7,9,0.62)]"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className={`mt-3 px-2 md:px-0 ${body}`}>
                  <span className="text-text">Vertical.</span> We leave room to reframe, so the phone version is cut from the original footage.
                </figcaption>
              </figure>
            </div>
            <p className="mt-10 max-w-[760px] px-2 text-[17px] leading-[1.55] text-muted md:px-0 md:text-[19px]">
              Nervous? Most people are. <span className="text-text">There&rsquo;s no pressure, and as many retakes as you like.</span>{" "}
              We use natural light where we can and one small mic, so it feels like a chat.
            </p>
          </div>
        </div>
      </section>

      {/* 3. After */}
      <section id="after" className={section}>
        <div className="mx-auto max-w-[1200px]">
          <div className="px-2 md:px-0">
            <SectionLabel>3. After the shoot</SectionLabel>
            <h2 className={`${h2} max-w-[900px]`}>
              First draft within two weeks. <span className="text-dim lg:block">Then it&rsquo;s your turn.</span>
            </h2>
          </div>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {after.map((s, i) => (
              <ScrollReveal as="li" key={s.title} stagger={i + 1} className="glass flex flex-col p-6 lg:min-h-[270px]">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-[17px] font-medium" aria-hidden="true">{i + 1}</span>
                  <OwnerTag owner={s.owner} />
                </div>
                <p className="mt-8 text-[14px] text-muted lg:mt-auto lg:pt-8">{s.when}</p>
                <h3 className={`mt-1 ${h3}`}>{s.title}</h3>
                <p className={`mt-2 lg:min-h-[90px] ${body}`}>{s.desc}</p>
              </ScrollReveal>
            ))}
          </ol>
          <p className={`mt-5 px-2 md:px-0 ${body}`}>
            Your footage is checked and backed up, and drafts, assets and final files all live in one shared Dropbox folder.
          </p>

          <figure className="mt-12 md:mt-16">
            <h3 className="display px-2 text-[1.75rem] md:px-0 md:text-[2.25rem]">Signing off should be easy</h3>
            <div className="mt-6">
              <ApprovalMockup />
            </div>
            <figcaption className={`mt-3 px-2 md:px-0 ${body}`}>
              A first look at the client dashboard we&rsquo;re building.
              <Check note="clients can't use this yet; happy to mention it?" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What you receive, at the real proportions */}
      <section id="receive" className={section}>
        <div className="mx-auto max-w-[1200px]">
          <div className="px-2 md:px-0">
            <SectionLabel>
              What you receive
              <Check note="sales snippets and the written case study aren't in the guide" />
            </SectionLabel>
            <h2 className={h2}>
              One shoot. <span className="text-dim">All of this.</span>
            </h2>
          </div>
          <div className="mt-10 grid gap-x-4 gap-y-9 md:grid-cols-[1.62fr_1fr]">
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-[24px]">
                <Still name="finished-film" alt="A frame from a finished customer film, with the founder’s name and subtitles on screen" sizes="(min-width: 768px) 740px, 96vw" />
              </div>
              <figcaption className="mt-4 px-2 md:px-0">
                <h3 className={h3}>Hero film</h3>
                <p className={`mt-1 ${body}`}>Widescreen, for your website and social. Usually up to three minutes.</p>
              </figcaption>
            </figure>
            <figure className="flex flex-col">
              <div className="grid flex-1 grid-cols-2 gap-3">
                {[
                  { still: "reel", position: "50% 50%", line: "integrate nicely together." },
                  { still: "reel-two", position: "38% 50%", line: "the obvious move was setting up" },
                ].map((r) => (
                  <div key={r.still} className="relative aspect-[9/16] overflow-hidden rounded-[24px] md:aspect-auto">
                    <Still name={r.still} position={r.position} sizes="(min-width: 768px) 450px, 60vw" />
                    <span className="absolute inset-x-[8%] bottom-[8%] text-balance text-center text-[13px] font-semibold leading-[1.45] lg:text-[16px]" aria-hidden="true">
                      <span className="box-decoration-clone rounded-[4px] bg-black/50 px-1.5 py-0.5">{r.line}</span>
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 px-2 md:px-0">
                <h3 className={h3}>Vertical reels</h3>
                <p className={`mt-1 ${body}`}>Around 30 seconds each, with subtitles built in.</p>
              </figcaption>
            </figure>
            <figure className="md:col-span-2">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1.62fr] md:grid-rows-2">
                {[
                  { still: "kitchen", position: "50% 50%", alt: "A chef pouring oil into a large pan in a bright kitchen", size: "col-span-2 aspect-[3/2] md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1", sizes: "(min-width: 768px) 780px, 100vw" },
                  { still: "b-roll", position: "80% 70%", alt: "A chef finishing a plate of grilled fish", size: "aspect-square md:aspect-auto", sizes: "(min-width: 768px) 520px, 90vw" },
                  { still: "sign", position: "50% 50%", alt: "The painted sign outside the Red Dog Saloon", size: "aspect-square md:aspect-auto", sizes: "(min-width: 768px) 520px, 90vw" },
                ].map((r) => (
                  <div key={r.still} className={`relative overflow-hidden rounded-[24px] ${r.size}`}>
                    <Still name={r.still} alt={r.alt} position={r.position} sizes={r.sizes} />
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 px-2 md:px-0">
                <h3 className={h3}>15 to 20 graded stills</h3>
                <p className={`mt-1 ${body}`}>
                  Portraits, product and the space, at full resolution. We keep the whole project on file too, so the edit can be reopened.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* What we need */}
      <section id="your-part" className={section}>
        <div className="mx-auto max-w-[1200px]">
          <div className="px-2 md:px-0">
            <SectionLabel>Your part</SectionLabel>
            <h2 className={h2}>
              What we need <span className="text-dim">from you.</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {needs.map((n) => (
              <li key={n.title} className="glass flex items-start gap-4 p-5 md:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-dark" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <div>
                  <h3 className={h3}>{n.title}</h3>
                  <p className={`mt-1.5 ${body}`}>{n.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand
        title="Got a customer in mind?"
        text="Book a 15-minute call and we’ll talk through whether their story would make a good film."
      />
    </>
  );
}
