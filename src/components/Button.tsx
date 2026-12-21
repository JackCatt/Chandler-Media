import Link from "next/link";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "cream";

/*
  Sticker buttons: a solid outline with a hard offset shadow that presses in on
  hover. On dark backgrounds the outline and shadow switch to cream.
*/
const styles: Record<Variant, string> = {
  primary: "text-white bg-accent-strong hover:bg-accent-hover",
  "ghost-dark": "text-text-on-dark bg-transparent hover:bg-text-on-dark/10",
  "ghost-light": "text-foreground bg-white-section hover:bg-cream",
  cream: "text-foreground bg-cream hover:bg-white",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onDark = variant === "ghost-dark",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onDark?: boolean;
}) {
  const ink = onDark ? "[--ink:var(--cream)]" : "[--ink:var(--dark)]";
  const cls = `${ink} inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--ink)] px-6 py-3 text-[14px] font-semibold shadow-[4px_4px_0_var(--ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--ink)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)] transition-[background-color,transform,box-shadow] duration-150 ${styles[variant]} ${className}`;
  const external = /^(https?:|mailto:)/.test(href);
  return external ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
