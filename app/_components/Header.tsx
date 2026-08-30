"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/_lib/cart";
import { scrollToHash } from "@/app/_lib/hash-scroll";
import { navActive, useVisibleSection, VISITS_HREF } from "@/app/_lib/nav";
import { useLocale } from "@/app/_lib/i18n";

/**
 * The three destinations.
 *
 * "Visites virtuelles" is an anchor, because that is what it is — the visits
 * live in a section of the home page, not on a route of their own — but it
 * lights up on `/visite/...` all the same: while you are inside a visit, the
 * nav should say which part of the site you are in, and the section the link
 * scrolls to is that part.
 *
 * Which one is current is `navActive` to answer, and the bottom bar asks the
 * same function the same question — the two bars used to disagree.
 */
const NAV_LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/stores", key: "nav.shops" },
  { href: VISITS_HREF, key: "nav.explore" },
];

export function Header() {
  const pathname = usePathname();
  const bar = useRef<HTMLSpanElement>(null);
  const { count, setOpen } = useCart();
  const { locale, setLocale, t, tn } = useLocale();
  const pop = useCountPop(count);

  useScrollProgress(bar);
  const section = useVisibleSection();

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-line">
      {/* Reading progress. Decorative, so it is hidden from the a11y tree —
          a screen reader has better ways to know where it is on the page. */}
      <span ref={bar} aria-hidden className="progress" />

      {/* Three columns, so the nav is centred on the header rather than on
          whatever is left after the wordmark — the two side columns are equal
          fractions and the nav sits between them at true centre. */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-[calc(var(--header-h)-1px)] grid grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* ── Wordmark ──
            The name in letterspaced serif caps, a hairline the exact width of
            the block, and the studio beneath it in the same optical width.
            Stacked and ruled, so the two lines belong to each other.

            The line under the rule used to name the mall. It names MVR World
            instead: the building is stated everywhere on the page already —
            the hero, the footer, the directory — and a wordmark that repeats
            it says nothing, where the signature says who made this.

            justify-self-start is load-bearing. This is a grid cell, and a grid
            item stretches to fill its column unless told not to. Left to
            stretch, the lockup took the whole left third of the header — and
            the hairline is `w-full` by design, so that it always matches the
            text above it, which meant it drew itself clean across the page. */}
        <Link
          href="/"
          className="group justify-self-start inline-flex flex-col gap-[5px] leading-none"
        >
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

        {/* Desktop nav. One capsule holding all three, with the current page
            as a filled pill inside it — the track says these are the same kind
            of thing and one of them is where you are. Before, the items floated
            free and only the active one had a shape, which read as a stray
            button rather than a selection. */}
        <nav className="hidden md:flex items-center justify-center">
          <div className="flex items-center gap-1 p-1 rounded-full border border-line bg-surface-2/70 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const active = navActive(link.href, pathname, section);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => scrollToHash(e, link.href, pathname)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                    active
                      ? "bg-brass text-on-brass"
                      : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right side */}
        <div className="flex items-center justify-end gap-2">
          {/* Language. Two words, not a dropdown: there are exactly two and
              a menu to choose between two is a menu too many. The current one
              is brass and the other is a button - which is also the affordance,
              since the one you can press is the one you are not reading in. */}
          <div className="flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase">
            {(["fr", "en"] as const).map((code, i) => (
              <span key={code} className="flex items-center gap-1">
                {i > 0 && <span aria-hidden className="text-line-strong">·</span>}
                <button
                  onClick={() => setLocale(code)}
                  aria-current={locale === code ? "true" : undefined}
                  className={
                    locale === code
                      ? "text-brass"
                      : "text-ink-3 hover:text-ink transition-colors"
                  }
                >
                  {code}
                </button>
              </span>
            ))}
          </div>

          {/* Basket. `data-cart-target` is the landing point for the
              fly-to-basket animation — ProductCard looks this up rather than
              being handed a ref through four layers of props. */}
          <button
            data-cart-target
            onClick={() => setOpen(true)}
            aria-label={
              count > 0 ? tn("cart.aria", count) : t("cart.aria_empty")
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
 * Drives the reading-progress bar. Writes to the node; returns nothing.
 *
 * This used to keep the position in React state and hand it back as a width
 * percentage, and it was why the page juddered on every scroll. Three faults,
 * all in one hairline:
 *
 *   1. setState on every scroll frame re-rendered the whole header each
 *      frame - and this header is sticky with a backdrop-blur, one of the
 *      most expensive things a browser can be asked to repaint. That cost
 *      landed on the scroll itself, so the whole page felt like it stuttered.
 *
 *   2. It animated width, which is laid out and painted every frame. A
 *      transform is composited: the same picture, none of the work.
 *
 *   3. Worst of the three, .progress also carried a 120ms width transition.
 *      A 120ms transition on a value rewritten every 16ms never arrives -
 *      each frame retargets it mid-flight, so the bar lurched instead of
 *      tracking. That visible wobble in the gold line was two animation
 *      systems fighting over one property.
 *
 * Now: no state, no transition, no layout. The position is written straight
 * to the element as a scaleX inside the rAF, which is the rule the hero
 * parallax already follows and for the same reason. Still one measurement per
 * frame, and still guarded against a page shorter than the viewport, where
 * the denominator is zero.
 */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollable > 0 ? doc.scrollTop / scrollable : 0;
      el.style.transform = `scaleX(${ratio})`;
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
  }, [ref]);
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
