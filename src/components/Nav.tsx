"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type NavItem = { href: string; label: string };

/* Nav items are passed in from the server layout, so they always match the live page list. */
export default function Nav({ items }: { items: NavItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes...
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  // ...and on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid
          ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(23,22,27,0.08)]"
          : "bg-cream"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cream focus:px-4 focus:py-2 focus:text-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[72px] max-w-[1296px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="hover:opacity-80 transition-opacity duration-200">
          <Image
            src="/logo-dark.png"
            alt="Chandler Media home"
            width={180}
            height={28}
            className="h-5 w-auto"
            preload
          />
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {items.map((item) => {
              const current = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`text-[14px] font-medium transition-colors duration-200 ${
                      current ? "text-foreground underline decoration-accent decoration-2 underline-offset-[6px]" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <NavCta />
        </nav>

        <button
          type="button"
          className="md:hidden -mr-2 p-2 text-foreground"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="md:hidden border-t border-border-light px-6 pb-8 pt-4"
      >
        <ul className="mb-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="display block py-3 text-[1.6rem] text-foreground border-b border-border-light"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <NavCta full />
      </nav>
    </header>
  );
}

function NavCta({ full = false }: { full?: boolean }) {
  const cls = `inline-flex items-center justify-center rounded-full border-2 border-dark px-5 py-2 text-[13px] font-semibold text-white bg-accent-strong shadow-[3px_3px_0_#17161B] hover:bg-accent-hover hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#17161B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark transition-[background-color,transform,box-shadow] duration-150 ${
    full ? "w-full py-3.5 text-[15px]" : ""
  }`;
  return /^(https?:|mailto:)/.test(site.bookingUrl) ? (
    <a href={site.bookingUrl} className={cls}>
      Book a call
    </a>
  ) : (
    <Link href={site.bookingUrl} className={cls}>
      Book a call
    </Link>
  );
}
