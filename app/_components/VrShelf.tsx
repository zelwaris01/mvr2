"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { VrCardListing } from "@/app/_lib/types";
import { VrCard } from "@/app/_components/VrCard";

/**
 * One category of virtual visits, as a slider.
 *
 * The section was a single thirteen-up grid that flattened hotels, exhibitions,
 * showrooms, property and heritage into one wall of thumbnails — you had to
 * read every caption to find a riad. One shelf per category, each scrolling on
 * its own, says what the portfolio is made of before anything is read.
 *
 * ── How it scrolls ──
 *
 * Native overflow scrolling with CSS snap points, not a transform-driven
 * carousel. That means a trackpad, a touch swipe, shift-wheel and the keyboard
 * all work for free, the cards stay in the document at their real positions,
 * and there is no state to desynchronise from what is on screen. The arrows
 * just call `scrollBy`.
 *
 * Everything else here is measurement: how far along the track is, whether
 * either end has been reached, and whether the shelf overflows at all. A shelf
 * of two cards on a wide screen does not overflow, so it shows no arrows and no
 * progress rail rather than dead controls.
 */
export function VrShelf({
  category,
  listings,
  order,
}: {
  category: string;
  listings: VrCardListing[];
  /** 1-based position of this shelf, shown as the brass 01/02/03 marker. */
  order: number;
}) {
  const track = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [overflows, setOverflows] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;

    // 2px of slack: sub-pixel layout means scrollLeft rarely lands exactly on
    // the maximum, and without it the right-hand arrow never disables.
    const max = el.scrollWidth - el.clientWidth;
    setOverflows(max > 2);
    setProgress(max > 2 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    measure();

    // Coalesced into one measurement per frame; a scroll fires far more often
    // than the numbers can meaningfully change.
    let raf = 0;
    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
      }
    };

    el.addEventListener("scroll", onScroll, { passive: true });

    // The track's own width decides whether it overflows, so watch the element
    // rather than the window — a sidebar opening changes one and not the other.
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  // Just under a full view, so the card at the edge stays partly visible and
  // the reader keeps their place instead of being teleported.
  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: "smooth" });
  };

  return (
    <section
      aria-label={`Visites virtuelles — ${category}`}
      className="flex flex-col gap-4"
    >
      {/* ── Head ── */}
      <div className="flex items-end justify-between gap-4">
        <div className="flex items-baseline gap-3 min-w-0">
          {/* The shelf index, in brass — it numbers the sections the way the
              cards number the spaces inside them. */}
          <span className="eyebrow flex-shrink-0 tabular-nums">
            {String(order).padStart(2, "0")}
          </span>
          <span aria-hidden className="h-px w-5 bg-brass-line flex-shrink-0" />
          <h3 className="font-display text-[20px] md:text-[25px] leading-none text-ink truncate">
            {category}
          </h3>
          <span className="text-[10.5px] uppercase tracking-[0.14em] text-ink-3 tabular-nums flex-shrink-0">
            {listings.length} espace{listings.length === 1 ? "" : "s"}
          </span>
        </div>

        {overflows && (
          <div className="flex items-center gap-2 flex-shrink-0">
            <Arrow dir="prev" onClick={() => page(-1)} disabled={atStart} />
            <Arrow dir="next" onClick={() => page(1)} disabled={atEnd} />
          </div>
        )}
      </div>

      {/* ── Track ──
          The right edge fades only while there is more to come, and the left
          only once you have moved — a mask on an edge with nothing behind it
          reads as a rendering fault. */}
      <div
        className={`relative ${
          overflows ? (atEnd ? "rail-mask-l" : atStart ? "rail-mask" : "rail-mask-x") : ""
        }`}
      >
        <div
          ref={track}
          className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-1 -mx-1 px-1"
        >
          {listings.map((listing, i) => (
            <div
              key={listing.slug}
              // Proportional, not fixed pixels. A card is a share of the
              // track, so a shelf behaves the same at 1024 and at 1920: at
              // 31% just over three fit, which means any shelf of four or
              // more always has a card peeking past the edge and always
              // scrolls. Fixed widths made that depend on the monitor —
              // 292px cards scrolled at 1280 and sat still at 1440.
              className="snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-[31%]"
            >
              <VrCard listing={listing} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Progress rail ──
          The thumb is sized to the share of the track on screen, so it doubles
          as a hint about how much is off it. */}
      {overflows && (
        <div className="relative h-[2px] rounded-full bg-line overflow-hidden">
          <span
            className="absolute inset-y-0 rounded-full bg-brass transition-[left] duration-150 ease-out"
            style={{ width: "34%", left: `${progress * 66}%` }}
          />
        </div>
      )}
    </section>
  );
}

/** Circular pager. Disabled rather than hidden at the ends, so the row's
 *  controls do not shift position as you scroll. */
function Arrow({
  dir,
  onClick,
  disabled,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "next" ? "Suivant" : "Précédent"}
      className="w-8 h-8 rounded-full border border-line grid place-items-center text-ink-2 transition-colors enabled:hover:text-brass enabled:hover:border-brass-line disabled:opacity-25 disabled:cursor-default"
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        className={dir === "prev" ? "rotate-180" : ""}
      >
        <polyline points="9 6 15 12 9 18" />
      </svg>
    </button>
  );
}
