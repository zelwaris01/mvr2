"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * The anchored sections of the home page that a nav item can stand for.
 *
 * Ordered as they appear in the document — `useVisibleSection` resolves an
 * overlap by taking the first of these that is on screen, so the order here
 * is the tie-break, not an accident of authoring.
 */
export const NAV_SECTIONS = ["visites"] as const;

/** The anchor that stands for the visits. */
export const VISITS_HREF = "/#visites";

/**
 * Whether a nav item is where the reader currently is.
 *
 * Shared by the header and the bottom bar, because the two disagreed. The
 * header learned to light "Explorer +" from the section on screen; the bottom
 * bar still only matched `/visite/...`, so on the home page — the one place
 * the link actually goes — the tab stayed dark and "Accueil" kept the
 * highlight for the whole page. One rule, one answer, both bars.
 *
 * `section` is the anchored section on screen, or null for none.
 */
export function navActive(
  href: string,
  pathname: string,
  section: string | null,
): boolean {
  if (href === VISITS_HREF) {
    // An anchor never changes the path, so it can only be current by way of
    // the section it points at — or by the reader being inside a visit.
    return pathname.startsWith("/visite/") || (pathname === "/" && section === "visites");
  }
  if (href === "/") {
    // Home gives way once an anchored section takes over, rather than owning
    // the page from top to footer.
    return pathname === "/" && section === null;
  }
  return pathname.startsWith(href);
}

/**
 * Which anchored section of the current page is on screen, or null for none.
 *
 * The margin pulls the trigger line to roughly a third down the viewport, so a
 * section counts as where you are once it is genuinely the thing being read,
 * not the moment its first pixel appears.
 *
 * Keyed on the pathname, and that is the whole point. Both navs are mounted in
 * the layout, which means they mount once for the life of the tab — so an
 * effect that ran only on mount ran on whichever page was loaded first. Land on
 * `/stores`, walk to the home page, and there had been no `#visites` in the DOM
 * to observe at the one moment this looked, so nothing was ever observed and
 * the link could not light. Re-running per navigation reattaches the observer
 * to the sections the new page actually has.
 */
export function useVisibleSection(): string | null {
  const pathname = usePathname();
  const [id, setId] = useState<string | null>(null);
  const [seen, setSeen] = useState(pathname);

  // Reset on navigation, in render rather than in the effect: a stale reading
  // outlives its page otherwise — the last section of the home page would
  // still be "on screen" while the next page paints, and on a page with no
  // anchored sections at all the effect below returns early and never clears
  // it. React discards this render and redoes it with the new value, so the
  // wrong highlight is never painted.
  if (seen !== pathname) {
    setSeen(pathname);
    setId(null);
  }

  useEffect(() => {
    const targets = NAV_SECTIONS.map((s) => document.getElementById(s)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (!targets.length) return;

    // Kept as a set rather than written straight to state: one callback can
    // carry several entries, and taking the last of them would let a section
    // leaving the band erase one that is still in it.
    const visible = new Set<string>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setId(NAV_SECTIONS.find((s) => visible.has(s)) ?? null);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return id;
}
