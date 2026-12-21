/*
  A visible draft marker for copy that still needs confirming.
  Search the code for "<Check" to find every one. Remove them before launch.
*/
export default function Check({ note }: { note?: string }) {
  return (
    <span className="check-tag" title={note}>
      CHECK{note ? `: ${note}` : ""}
    </span>
  );
}
