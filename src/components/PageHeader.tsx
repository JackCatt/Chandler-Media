import SectionLabel from "./SectionLabel";

/* The dark header at the top of every inner page. */
export default function PageHeader({
  label,
  title,
  intro,
  children,
  extraBottom = false,
  compact = false,
}: {
  label: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  extraBottom?: boolean;
  compact?: boolean;
}) {
  const bottom = extraBottom ? "pb-0" : compact ? "pb-12 md:pb-16" : "pb-16 md:pb-24";
  const top = compact ? "pt-28 md:pt-36" : "pt-32 md:pt-44";
  return (
    <section className={`dark-section text-text-on-dark px-6 md:px-12 ${top} ${bottom}`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel dark>{label}</SectionLabel>
        <h1 className="max-w-[900px] text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] font-bold leading-[1.04] tracking-[-0.035em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-[620px] text-[17px] md:text-[19px] leading-[1.65] text-muted-dark">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
