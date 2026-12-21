import { showDrafts } from "@/lib/site";

/*
  A visible draft marker for anything that still needs confirming.
  Search the code for "<Check" and "<Draft" to find every one.
  Both are hidden on the live site (see showDrafts in src/lib/site.ts).
*/
export default function Check({ note }: { note?: string }) {
  if (!showDrafts) return null;
  return (
    <span className="check-tag" title={note}>
      CHECK{note ? `: ${note}` : ""}
    </span>
  );
}

/* Unconfirmed copy: shown with a CHECK tag in drafts, left out entirely on the live site. */
export function Draft({ note, children }: { note?: string; children: React.ReactNode }) {
  if (!showDrafts) return null;
  return (
    <>
      {children}
      <Check note={note} />
    </>
  );
}
