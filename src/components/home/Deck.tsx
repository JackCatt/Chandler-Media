"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import PhotoBlur from "../PhotoBlur";
import type { DeckItem } from "@/lib/site";

/*
  The fanned deck of film cards. Swipe, use the arrows, or press a side card to
  bring it to the middle. The row underneath describes the card in the middle
  and plays its film (YouTube only loads once someone presses play).
*/
export default function Deck({ items }: { items: DeckItem[] }) {
  const [active, setActive] = useState(0);
  const [film, setFilm] = useState<DeckItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const downAt = useRef<number | null>(null);
  const swiped = useRef(false);

  const n = items.length;
  const current = items[active];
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

  return (
    <div>
      <div
        className="deck"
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
            // The arrows and the button below do the same job for keyboards and screen readers.
            <div
              key={item.still}
              className="deck-card cursor-pointer"
              data-active={o === 0}
              aria-hidden="true"
              style={{ "--o": o, "--a": Math.abs(o), zIndex: 5 - Math.abs(o) } as React.CSSProperties}
              onClick={() => {
                if (swiped.current) return;
                if (o !== 0) setActive(i);
                else if (item.youtubeId) play(item);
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
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-4 flex max-w-[640px] items-end justify-between gap-5 px-6">
        <div aria-live="polite">
          <p className="quiet-label">
            {current.name}, {current.detail.toLowerCase()}
          </p>
          <p className="mt-1 text-[1.4rem] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[1.7rem]">{current.title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Arrow label="Previous film" onClick={() => move(-1)} d="M12 4l-6 6 6 6" />
          <Arrow label="Next film" onClick={() => move(1)} d="M8 4l6 6-6 6" />
          {current.youtubeId ? (
            <button type="button" onClick={() => play(current)} className={pill}>
              Watch<span className="sr-only">: {current.title}</span>
            </button>
          ) : (
            <Link href={current.href ?? "/case-studies"} className={pill}>
              View<span className="sr-only">: {current.title}</span>
            </Link>
          )}
        </div>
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

function Arrow({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="hidden h-12 w-12 items-center justify-center rounded-full bg-surface-2 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-cream sm:flex"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
}
