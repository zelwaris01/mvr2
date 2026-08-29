"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/_lib/cart";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/stores", label: "Boutiques" },
];

export function Header() {
  const pathname = usePathname();
  const progress = useScrollProgress();
  const { count, setOpen } = useCart();
  const pop = useCountPop(count);

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-line">
      {/* Reading progress. Decorative, so it is hidden from the a11y tree —
          a screen reader has better ways to know where it is on the page. */}
      <span aria-hidden className="progress" style={{ width: `${progress}%` }} />

      <div className="max-w-6xl mx-auto px-5 md:px-8 h-[74px] flex items-center justify-between">
        {/* ── Wordmark ──
            The name in letterspaced serif caps, a hairline the exact width of
            the block, and the studio beneath it in the same optical width.
            Stacked and ruled, so the two lines belong to each other.

            The line under the rule used to name the mall. It names MVR World
            instead: the building is stated everywhere on the page already —
            the hero, the footer, the directory — and a wordmark that repeats
            it says nothing, where the signature says who made this. */}
        <Link href="/" className="group flex flex-col gap-[5px] leading-none">
          <span className="font-display text-[23px] text-ink tracking-[0.16em] leading-none">
            MVR SHOP
          </span>
          <span
            aria-hidden
            className="h-px w-full bg-line-strong group-hover:bg-brass transition-colors"
          />
          <span className="text-[9.5px] uppercase tracking-[0.34em] text-ink-3 leading-none group-hover:text-brass transition-colors">
            by MVR World
          </span>
        </Link>

        {/* Desktop pill nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-colors border ${
                  active
                    ? "text-brass bg-brass-soft border-brass-line"
                    : "text-ink-2 border-line hover:text-ink hover:bg-surface-2 hover:border-line-strong"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Basket. `data-cart-target` is the landing point for the
              fly-to-basket animation — ProductCard looks this up rather than
              being handed a ref through four layers of props. */}
          <button
            data-cart-target
            onClick={() => setOpen(true)}
            aria-label={
              count > 0 ? `Panier, ${count} article${count === 1 ? "" : "s"}` : "Panier vide"
            }
            className={`relative w-10 h-10 rounded-full bg-surface-2 border flex items-center justify-center transition-colors ${
              count > 0
                ? "border-brass-line text-brass"
                : "border-line text-ink-3 hover:text-brass hover:border-brass-line"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>

            {/* The count comes from localStorage, which the server cannot
                read, so it is painted only once mounted — rendering it on the
                first pass would make that paint disagree with the server's. */}
            {count > 0 && (
              <span
                key={pop}
                className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-brass text-on-brass text-[11px] font-bold grid place-items-center tabular-nums animate-badge-pop"
              >
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * How far down the page the reader is, 0–100.
 *
 * Read inside a rAF so a fast scroll coalesces into one measurement per frame
 * instead of one per event, and guarded against a page shorter than the
 * viewport, where the denominator is zero and the bar would otherwise be NaN.
 */
function useScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      setPct(scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return pct;
}

/**
 * A counter that increments whenever the basket count *rises*.
 *
 * Used as a React `key` on the badge, which remounts the element and so
 * replays its entrance animation. Cheaper and more reliable than removing and
 * re-adding a class, which has to fight the browser's animation dedup.
 *
 * Only on a rise: taking something out of the basket should not celebrate.
 */
function useCountPop(count: number) {
  const [pop, setPop] = useState(0);
  const previous = useRef(count);

  useEffect(() => {
    if (count > previous.current) setPop((n) => n + 1);
    previous.current = count;
  }, [count]);

  return pop;
}
