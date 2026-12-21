import Image from "next/image";
import ScrollReveal from "../ScrollReveal";
import SectionLabel from "../SectionLabel";

/*
  "What you get", shown rather than told: each deliverable as a frame in its
  real shape, using stills from our own films.
*/

function Tag({ title, spec }: { title: string; spec: string }) {
  return (
    <span className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="rounded-full bg-cream px-3 py-1 text-[13px] font-semibold text-foreground shadow-sm">
        {title}
      </span>
      <span className="rounded-full bg-dark/75 px-2.5 py-1 font-mono text-[11px] text-cream backdrop-blur-sm">
        {spec}
      </span>
    </span>
  );
}

function Still({ src, position = "center" }: { src: string; position?: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="(min-width: 1024px) 700px, 100vw"
      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      style={{ objectPosition: position }}
    />
  );
}

const tile = "group relative overflow-hidden rounded-xl bg-dark";

export default function Kit() {
  return (
    <section className="bg-cream px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 md:mb-16 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
          <div>
            <SectionLabel scene="02">What you get</SectionLabel>
            <h2 className="display text-[1.7rem] sm:text-[2.15rem] md:text-[2.65rem]">
              One interview. Everything your team needs.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.7] text-muted">
            Every case study comes with the full kit, cut to the right shape for every place you&rsquo;ll
            use it. No add-ons. Just a folder of finished assets that marketing and sales will actually
            use.
          </p>
        </div>

        <ScrollReveal>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-12 md:grid-rows-6 md:gap-4 md:aspect-[16/7.2]">
            {/* 16:9 hero film */}
            <li className={`${tile} col-span-2 aspect-video md:aspect-auto md:col-span-7 md:row-span-4`}>
              <Still src="/stills/lightspeed.jpg" />
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-strong text-white" aria-hidden="true">
                <svg width="16" height="18" viewBox="0 0 16 18" className="ml-0.5"><path d="M15 9L1 17V1L15 9Z" fill="currentColor" /></svg>
              </span>
              <Tag title="Hero film" spec="2–3 min" />
            </li>

            {/* 9:16 social cut-down */}
            <li className={`${tile} row-span-2 md:col-span-3 md:row-span-6`}>
              <Still src="/stills/maven.jpg" position="38% center" />
              <span className="absolute inset-x-3 top-3 flex gap-1" aria-hidden="true">
                <span className="h-[3px] flex-1 rounded bg-cream" />
                <span className="h-[3px] flex-1 rounded bg-cream/40" />
                <span className="h-[3px] flex-1 rounded bg-cream/40" />
              </span>
              <Tag title="Social cut-downs" spec="× 3–4" />
            </li>

            {/* square sales snippet */}
            <li className={`${tile} aspect-square md:aspect-auto md:col-span-2 md:row-span-3`}>
              <Still src="/stills/company-watch.jpg" position="40% center" />
              <Tag title="Sales snippets" spec="30–60 sec" />
            </li>

            {/* stills */}
            <li className={`${tile} aspect-square md:aspect-auto md:col-span-2 md:row-span-3`}>
              <Still src="/stills/showreel.jpg" position="55% center" />
              <Tag title="Stills" spec="Set" />
            </li>

            {/* pull quotes */}
            <li className="relative col-span-1 flex aspect-square flex-col justify-between overflow-hidden rounded-xl bg-accent-strong p-5 text-cream md:aspect-auto md:col-span-3 md:row-span-2">
              <span className="display text-[2.5rem] leading-[0.6]" aria-hidden="true">&ldquo;</span>
              <span className="space-y-2" aria-hidden="true">
                <span className="block h-2.5 w-[90%] rounded bg-cream/80" />
                <span className="block h-2.5 w-[70%] rounded bg-cream/80" />
              </span>
              <span className="rounded-full bg-cream px-3 py-1 text-[13px] font-semibold text-foreground self-start">
                Pull quotes
              </span>
            </li>

            {/* written case study */}
            <li className="relative col-span-1 flex aspect-square flex-col overflow-hidden rounded-xl border border-border-light bg-white-section p-5 md:aspect-auto md:col-span-4 md:row-span-2">
              <span className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted" aria-hidden="true">
                Case study
              </span>
              <span className="space-y-2" aria-hidden="true">
                <span className="block h-3 w-[75%] rounded bg-foreground" />
                <span className="block h-2 w-full rounded bg-border-light" />
                <span className="block h-2 w-[92%] rounded bg-border-light" />
                <span className="hidden md:block h-2 w-[80%] rounded bg-border-light" />
              </span>
              <span className="mt-auto flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-foreground px-3 py-1 text-[13px] font-semibold text-cream">
                  Written case study
                </span>
                <span className="font-mono text-[11px] text-muted">Draft</span>
              </span>
            </li>
          </ul>
        </ScrollReveal>

        <p className="mt-8 flex flex-col gap-2 rounded-xl bg-dark px-6 py-5 text-cream sm:flex-row sm:items-center sm:gap-4">
          <span className="display text-[1.1rem] text-accent-soft">Plus</span>
          <span className="text-[16px] leading-[1.6]">
            <strong className="font-semibold">We handle your customer.</strong>{" "}
            <span className="text-muted-dark">
              Briefing, scheduling and approvals. You make one introduction; we do the rest.
            </span>
          </span>
        </p>
      </div>
    </section>
  );
}
