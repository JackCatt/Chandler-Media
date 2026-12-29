import Link from "next/link";

/*
  Two buttons, nothing more:
  - primary: a solid white pill, the main action on any screen
  - ghost:   see-through glass, for the secondary action
*/
type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-white text-bg hover:bg-cream",
  ghost: "bg-surface-2 text-text hover:bg-white/20",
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
  const sizes = size === "sm" ? "h-10 px-5 text-[14px]" : "h-13 px-7 text-[16px]";
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream transition-colors duration-200 ${sizes} ${styles[variant]} ${className}`;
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
