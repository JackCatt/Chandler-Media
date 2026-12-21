import Link from "next/link";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "cream";

const styles: Record<Variant, string> = {
  primary:
    "text-white bg-accent-strong hover:bg-accent-hover focus-visible:outline-accent-strong",
  "ghost-dark":
    "text-text-on-dark border border-text-on-dark/25 hover:bg-text-on-dark/5 hover:border-text-on-dark/40 focus-visible:outline-text-on-dark",
  "ghost-light":
    "text-foreground border border-foreground/20 hover:bg-foreground/[0.04] hover:border-foreground/35 focus-visible:outline-foreground",
  cream: "text-foreground bg-cream hover:bg-white focus-visible:outline-cream",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 ${styles[variant]} ${className}`;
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
