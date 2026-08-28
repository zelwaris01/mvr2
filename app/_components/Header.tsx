"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/app/_lib/useTheme";
import { useCart } from "@/app/_lib/cart";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/stores", label: "Boutiques" },
];

export function Header() {
  const { theme, toggle, mounted } = useTheme();
  const pathname = usePathname();
  const progress = useScrollProgress();
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-line">
      {/* Reading progress. Decorative, so it is hidden from the a11y tree —
          a screen reader has better ways to know where it is on the page. */}
      <span aria-hidden className="progress" style={{ width: `${progress}%` }} />

      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Wordmark — elegant serif */}
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-display text-2xl text-ink tracking-[0.04em] leading-none">
            MVR Shop
          </span>
          <span className="hidden sm:inline text-ink-3 text-[10px] uppercase tracking-[0.18em]">
            Arribat Center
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
                className={`px-4 py-2 rounded-full text-[11.5px] font-medium tracking-wide transition-colors border ${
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
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Changer le thème"
            className="w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center text-ink-3 hover:text-brass hover:border-brass-line transition-colors"
          >
            {mounted && theme === "dark" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
            )}
          </button>

          {/* Basket. The count is only painted after mount — it comes from
              localStorage, which the server cannot read, so rendering it
              straight away would make the first paint disagree. */}
          <button
            onClick={() => setOpen(true)}
            aria-label={
              count > 0 ? `Panier, ${count} article${count === 1 ? "" : "s"}` : "Panier vide"
            }
            className="relative w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center text-ink-3 hover:text-brass hover:border-brass-line transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>

            {mounted && count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-brass text-on-brass text-[9.5px] font-bold grid place-items-center tabular-nums animate-scale-in">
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
