import Image from "next/image";
import Link from "next/link";
import { isLive, site } from "@/lib/site";
import Check from "./Check";

const allColumns = [
  {
    title: "Work",
    links: [
      { href: "/case-studies", label: "Case studies" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/programmes", label: "Programmes" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

// Only link to pages that exist on the live site.
const columns = allColumns
  .map((col) => ({ ...col, links: col.links.filter((l) => isLive(l.href)) }))
  .filter((col) => col.links.length > 0);

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 md:px-12 pt-16 pb-10 md:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(var(--cols),1fr)_1.2fr] md:gap-10" style={{ "--cols": columns.length } as React.CSSProperties}>
          <div>
            <Image
              src="/logo-white.png"
              alt="Chandler Media"
              width={180}
              height={28}
              className="mb-4 h-5 w-auto"
            />
            <p className="max-w-xs text-[14px] leading-[1.7] text-muted">{site.tagline}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mono-label mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-muted hover:text-text transition-colors duration-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="mono-label mb-4">
              Say hello
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mb-2.5 block text-[14px] text-muted hover:text-text transition-colors duration-200"
            >
              {site.email}
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] text-muted hover:text-text transition-colors duration-200"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Chandler Media Ltd. Registered in England and Wales
            {site.companyNumber ? `, no. ${site.companyNumber}` : <Check note="company number" />}
            .
          </p>
          {isLive("/privacy") && (
            <Link href="/privacy" className="hover:text-text transition-colors duration-200">
              Privacy
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
