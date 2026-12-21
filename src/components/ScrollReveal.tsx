"use client";

import { useEffect, useRef } from "react";

/* Fades content up as it scrolls into view. Content stays visible without
   JavaScript and for people who prefer reduced motion (see globals.css). */
export default function ScrollReveal({
  children,
  className = "",
  stagger,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal when it scrolls into view, or straight away if the visitor has
        // already scrolled past it (fast scrolling, links to #anchors, back button).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`fade-in-up ${stagger ? `stagger-${stagger}` : ""} ${className}`}>
      {children}
    </Tag>
  );
}
