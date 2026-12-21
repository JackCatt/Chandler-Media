import SectionLabel from "./SectionLabel";

/* The header at the top of every inner page: a faint grid, a label and a headline. */
export default function PageHeader({
  label,
  title,
  intro,
  children,
  compact = false,
}: {
  label: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`grid-bg px-6 md:px-12 ${compact ? "pt-32 pb-12 md:pt-40 md:pb-16" : "pt-36 pb-16 md:pt-48 md:pb-24"}`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="display max-w-[900px] text-[2.75rem] sm:text-[3.5rem] md:text-[4.5rem]">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-[600px] text-[17px] leading-[1.65] text-muted md:text-[19px]">{intro}</p>
        )}
        {children}
      </div>
    </section>
  );
}
