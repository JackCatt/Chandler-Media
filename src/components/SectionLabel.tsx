/*
  The small mono label above each section heading, styled like a film slate:
  "SC. 02 — The work".
*/
export default function SectionLabel({
  scene,
  children,
  dark = false,
  center = false,
}: {
  scene?: string;
  children: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`mb-6 flex flex-col ${center ? "items-center" : "items-start"}`}>
      <div className="w-8 h-[2px] bg-accent mb-5" aria-hidden="true" />
      <p
        className={`font-mono text-[11px] tracking-[0.2em] uppercase ${
          dark ? "text-muted-dark" : "text-muted"
        }`}
      >
        {scene && (
          <>
            <span className={dark ? "text-accent-soft" : "text-accent-ink"}>Sc. {scene}</span>
            <span aria-hidden="true"> — </span>
          </>
        )}
        {children}
      </p>
    </div>
  );
}
