"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import PhotoBlur from "../PhotoBlur";
import type { DeckItem } from "@/lib/site";

/*
  The fanned deck of film cards. Swipe, use the arrow keys, or press a side card
  to bring it to the middle. Pressing the middle card plays its film (YouTube only
  loads then), or opens its case study if the film isn't online yet.
*/
export default function Deck({ items }: { items: DeckItem[] }) {
  const [active, setActive] = useState(0);
  const [film, setFilm] = useState<DeckItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const downAt = useRef<number | null>(null);
  const swiped = useRef(false);

  const n = items.length;
  const router = useRouter();
  const move = (by: number) => setActive((a) => (a + by + n) % n);
  // Shortest way round the loop, so the deck always has cards on both sides.
  const offset = (i: number) => {
    const d = (i - active + n) % n;
    return d > n / 2 ? d - n : d;
  };

  const play = (item: DeckItem) => {
    setFilm(item);
    dialog.current?.showModal();
  };

  const press = (item: DeckItem, i: number) => {
    if (swiped.current) return;
    if (i !== active) setActive(i);
    else if (item.youtubeId) play(item);
    else router.push(item.href ?? "/case-studies");
  };

  return (
    <div>
      <div
        className="deck"
        role="group"
        aria-label="Our films"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onPointerDown={(e) => {
          downAt.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (downAt.current === null) return;
          const dx = e.clientX - downAt.current;
          downAt.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            move(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => (downAt.current = null)}
      >
        {items.map((item, i) => {
          const o = offset(i);
          return (
            <button
              type="button"
              key={item.still}
              className="deck-card cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-cream"
              data-active={o === 0}
              aria-label={`${o !== 0 ? "Show" : item.youtubeId ? "Watch" : "View case study"}: ${item.name}, ${item.detail}`}
              style={{ "--o": o, "--a": Math.abs(o), zIndex: 5 - Math.abs(o) } as React.CSSProperties}
              onClick={(e) => {
                // Keyboard presses never follow a swipe.
                if (e.detail === 0) swiped.current = false;
                press(item, i);
              }}
            >
              <Image
                src={item.still}
                alt=""
                fill
                sizes="900px"
                draggable={false}
                preload={i === 0}
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
              <PhotoBlur src={item.still} position={item.position} sizes="900px" />
              <div className="absolute inset-x-4 bottom-8 text-center">
                <p className="text-[1.6rem] font-medium leading-tight tracking-[-0.02em]">{item.name}</p>
                <p className="mt-1 text-[16px]">{item.detail}</p>
              </div>
              <span
                className={`absolute right-5 top-5 flex h-13 w-13 items-center justify-center rounded-full bg-white text-bg transition-opacity duration-300 ${
                  o === 0 ? "" : "opacity-0"
                }`}
                aria-hidden="true"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {item.youtubeId ? <path d="M7 4.5l8.5 5.5L7 15.5z" fill="currentColor" /> : <path d="M6 14l8-8M7.5 6H14v6.5" />}
                </svg>
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        className="film-dialog"
        aria-label={film?.title ?? "Film"}
        onClose={() => setFilm(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {film && (
          <>
            <iframe
              className="block aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1&start=${film.start ?? 0}`}
              title={film.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <div className="flex items-center justify-between gap-4 bg-dark px-6 py-4 text-text">
              <p className="font-medium">{film.title}</p>
              <button type="button" className={pill} onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

const pill =
  "inline-flex h-12 items-center rounded-full bg-white px-6 text-[16px] font-medium text-bg transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";
