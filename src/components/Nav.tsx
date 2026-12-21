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
          ? "bg-bg/80 backdrop-blur-xl border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cream focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] max-w-[1296px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="hover:opacity-80 transition-opacity duration-200">
          <Image
            src="/logo-white.png"
            alt="Chandler Media home"
            width={180}
            height={28}
            className="h-5 w-auto"
            preload
          />
        </Link>

        <nav aria-label="Main" className="hidden md:flex flex-1 items-center justify-end gap-8">
          <ul className="flex items-center gap-7">
            {items.map((item) => {
              const current = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`text-[14px] font-medium transition-colors duration-200 ${
                      current ? "text-text" : "text-muted hover:text-text"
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
          className="md:hidden -mr-2 p-2 text-text"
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
        className="md:hidden border-t border-line bg-bg px-6 pb-8 pt-4"
      >
        <ul className="mb-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-4 text-[1.25rem] font-medium tracking-[-0.02em] text-text border-b border-line"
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
  const cls = `inline-flex items-center justify-center rounded-lg bg-cream px-3.5 h-9 text-[13px] font-medium text-bg hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream transition-colors duration-200 ${
    full ? "w-full h-12 text-[15px]" : ""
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
