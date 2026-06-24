"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(245,244,240,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-8 md:px-12 flex items-center justify-between h-[72px]">
        <a
          href="#"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-200"
        >
          <Image
            src="/logo-white.png"
            alt="Chandler Media"
            width={180}
            height={32}
            className="h-5 w-auto"
            priority
          />
        </a>
        <a
          href="mailto:katie@chandlermedia.co.uk?subject=Booking%20a%20call%20with%20Chandler%20Media"
          className="inline-flex items-center px-5 py-2.5 text-[13px] font-medium text-text-on-dark border border-text-on-dark/20 rounded hover:bg-text-on-dark/5 hover:border-text-on-dark/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark active:scale-[0.97] transition-[background-color,border-color,transform] duration-200"
        >
          Get in touch
        </a>
      </div>
    </nav>
  );
}
