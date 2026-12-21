/*
  The kicker above a section heading: a short vermillion line of text with an
  optional number, e.g. "01  What you get".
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
    <p
      className={`mb-5 flex items-center gap-3 text-[15px] font-semibold ${center ? "justify-center" : ""} ${
        dark ? "text-accent-soft" : "text-accent-ink"
      }`}
    >
      {scene && (
        <span
          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-mono text-[11px] font-medium ${
            dark ? "bg-accent-soft/15" : "bg-accent/10"
          }`}
        >
          {scene}
        </span>
      )}
      {children}
    </p>
  );
}
