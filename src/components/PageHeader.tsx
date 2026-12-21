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
  const top = compact ? "pt-14 md:pt-20" : "pt-20 md:pt-28";
  return (
    <section className="pt-[84px]">
     <div className={`panel dark-section text-text-on-dark px-6 md:px-12 ${top} ${bottom}`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel dark>{label}</SectionLabel>
        <h1 className="max-w-[900px] display text-[3.25rem] sm:text-[4.5rem] md:text-[6rem]">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-[620px] text-[17px] md:text-[19px] leading-[1.65] text-muted-dark">
            {intro}
          </p>
        )}
        {children}
      </div>
     </div>
    </section>
  );
}
