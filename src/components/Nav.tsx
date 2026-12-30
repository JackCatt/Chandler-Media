"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

type NavItem = { href: string; label: string };

const tabs = [
  { href: "/", label: "Home", icon: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { href: "/case-studies", label: "Work", icon: "M4 5h16v14H4zM10 9l5 3-5 3z" },
  { href: "/#kit", label: "The kit", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/how-it-works", label: "Process", icon: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" },
];

/*
  Larger screens: a floating dark pill at the top.
  Phones: the logo at the top and an app-style tab bar at the bottom, with a
  round red button to book a call.
  Items are passed in from the server layout, so they always match the live page list.
*/
export default function Nav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  // Same rule as the top menu: only link to pages the server says are live.
  const liveTabs = tabs.filter((t) => t.href.startsWith("/#") || t.href === "/" || items.some((i) => i.href === t.href));
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-bg"
      >
        Skip to content
      </a>

      <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 md:fixed md:pt-5">
        <div className="mx-auto flex h-14 max-w-fit items-center gap-10 rounded-full bg-[#0D0A0B]/90 px-6 backdrop-blur-xl md:h-16 md:pl-7 md:pr-2.5">
          <Link href="/" className={`rounded transition-opacity hover:opacity-80 ${focus}`}>
            <Image src="/logo-white.png" alt="Chandler Media home" width={180} height={28} className="h-5 w-auto" preload />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {items.map((item) => {
              const current = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`rounded text-[15px] font-medium transition-colors hover:text-text ${focus} ${current ? "text-text" : "text-muted"}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={site.bookingUrl}
              className={`inline-flex h-11 items-center rounded-full bg-white px-5 text-[15px] font-medium text-bg transition-colors hover:bg-cream ${focus}`}
            >
              Book a call
            </a>
          </nav>
        </div>
      </header>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-[max(14px,env(safe-area-inset-bottom))] z-50 flex items-center justify-center gap-2.5 px-3 md:hidden"
      >
        <ul className="flex h-16 max-w-[330px] flex-1 items-center rounded-full bg-[#0D0A0B]/95 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          {liveTabs.map((t) => {
            const current = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
            return (
              <li key={t.href} className="h-full flex-1">
                <Link
                  href={t.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-0.5 rounded-full text-[12px] ${focus} ${
                    current ? "bg-white/15 text-text" : "text-muted"
                  }`}
                >
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={t.icon} />
                  </svg>
                  {t.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <a
          href={site.bookingUrl}
          aria-label="Book a call"
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] ${focus}`}
        >
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z" />
          </svg>
        </a>
      </nav>
    </>
  );
}
