/*
  The small label above a section heading, in mono: a red number, then a name.
  e.g. "01  WHAT SHIPS"
*/
export default function SectionLabel({
  scene,
  children,
  center = false,
}: {
  scene?: string;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <p className={`mono-label mb-5 flex items-center gap-2.5 ${center ? "justify-center" : ""}`}>
      {scene && <span className="font-medium text-accent-soft">{scene}</span>}
      {children}
    </p>
  );
}
