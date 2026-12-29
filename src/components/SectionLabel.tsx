/* The small quiet label above a section heading. */
export default function SectionLabel({
  children,
  center = false,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <p className={`quiet-label mb-3 ${center ? "text-center" : ""}`}>
      {children}
    </p>
  );
}
