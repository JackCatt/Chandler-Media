import Link from "next/link";

/*
  Two buttons, nothing more:
  - primary: solid cream, the main action on any screen
  - ghost:   a hairline outline, for the secondary action
*/
type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-cream text-bg hover:bg-white",
  ghost: "border border-line-strong text-text hover:border-white/30 hover:bg-white/[0.04]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
}) {
  const sizes = size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-5 text-[14px]";
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream transition-colors duration-200 ${sizes} ${styles[variant]} ${className}`;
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
