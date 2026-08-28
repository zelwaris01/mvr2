"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { STORES } from "@/app/_lib/stores-data";
import { StoreCard } from "@/app/_components/StoreCard";
import { SectionTitle } from "@/app/_components/SectionTitle";
import { Reveal } from "@/app/_components/Reveal";
import { Tilt } from "@/app/_components/Tilt";

/** The pseudo-category that lifts the filter rather than applying one. */
const ALL = "Tout";

/**
 * Built from the roster, not typed by hand: the old list named Chaussures — a
 * category no shop in either scan belongs to — and had no Électronique,
 * Lingerie, Animation or Événement, so four real shops were unreachable by
 * filter. Tag a shop in Workshop and its category appears here on its own.
 *
 * Real categories first, `Tout` last. It used to lead the row and be the
 * default, which made the filter look like decoration: the page already showed
 * everything, so the only thing a pill could do was subtract. Opening on a
 * category means the row is doing something the moment the page loads, and
 * seeing everything is a deliberate choice at the end of it.
 */
const CATEGORIES = [
  ...[...new Set(STORES.map((s) => s.category))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  ),
  ALL,
];

/** How many shops sit in a category — or in all of them, for `Tout`. */
function countIn(cat: string): number {
  return cat === ALL
    ? STORES.length
    : STORES.filter((s) => s.category === cat).length;
}

/**
 * Where it opens: the category holding the most shops.
 *
 * Derived rather than named, so it cannot rot as the roster changes, and the
 * busiest category means the first screen arrives full instead of showing a
 * lone card. Ties break alphabetically, which keeps the choice stable between
 * builds rather than depending on the order shops happen to be written in.
 */
const DEFAULT_CATEGORY = [...new Set(STORES.map((s) => s.category))]
  .map((cat) => ({ cat, n: countIn(cat) }))
  .sort((a, b) => b.n - a.n || a.cat.localeCompare(b.cat, "fr"))[0].cat;

/**
 * The filtered shop grid, shared by the home page and the directory.
 *
 * One component rather than two, because they had drifted: the home page had a
 * dead "Tout 15" pill beside a link, the directory had the working filter, and
 * only one of them ever got a fix.
 *
 * The single difference is what "Tout voir" does. Give it `allHref` — the home
 * page does — and it becomes a link out to the full directory, which is the
 * behaviour asked for: filter in place on the landing page, or click through
 * to see everything. Leave it off, as the directory page does, and it filters
 * in place like every other pill, because there is nowhere further to go.
 */
export function StoreDirectory({
  title,
  allHref,
}: {
  title: string;
  /** When set, "Tout voir" navigates here instead of clearing the filter. */
  allHref?: string;
}) {
  const [filter, setFilter] = useState(DEFAULT_CATEGORY);

  const shown = useMemo(
    () =>
      filter === ALL ? STORES : STORES.filter((s) => s.category === filter),
    [filter],
  );

  const pillClass = (cat: string) =>
    `pill flex-shrink-0 gap-1.5 ${filter === cat ? "pill-on" : "pill-off"}`;

  const count = (cat: string) => (
    <span
      className={`text-[11px] tabular-nums ${
        filter === cat ? "opacity-60" : "opacity-45"
      }`}
    >
      {countIn(cat)}
    </span>
  );

  return (
    <>
      <Reveal>
        <SectionTitle
          eyebrow={
            filter === ALL
              ? `Arribat Center · ${STORES.length} enseignes & espaces`
              : `${filter} · ${shown.length} sur ${STORES.length}`
          }
          action={
            <div className="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-1 px-1 py-1">
              {CATEGORIES.map((cat) =>
                cat === ALL && allHref ? (
                  <Link key={cat} href={allHref} className={pillClass(cat)}>
                    Tout voir
                    {count(cat)}
                  </Link>
                ) : (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    aria-pressed={filter === cat}
                    className={pillClass(cat)}
                  >
                    {cat === ALL ? "Tout voir" : cat}
                    {count(cat)}
                  </button>
                ),
              )}
            </div>
          }
        >
          {title}
        </SectionTitle>
      </Reveal>

      {/* Three up rather than four: the cards carry a 4:3 photograph with the
          name set over it, and at a quarter of 1440px that photograph is too
          small to be the reason anyone clicks. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
        {shown.map((store, i) => (
          // The stagger walks across the row and resets, so a three-up row
          // arrives as a sweep rather than all at once. Mod 3 so the last card
          // of a long list never waits for its turn.
          <Reveal key={store.slug} delay={(i % 3) * 90} className="h-full">
            <Tilt>
              <StoreCard store={store} />
            </Tilt>
          </Reveal>
        ))}
      </div>

      {shown.length === 0 && (
        <div className="text-center py-24">
          <p className="font-display text-[24px] text-ink-2">
            Aucune boutique dans cette catégorie
          </p>
          <button
            onClick={() => setFilter(DEFAULT_CATEGORY)}
            className="btn btn-ghost mt-6"
          >
            Revenir à {DEFAULT_CATEGORY}
          </button>
        </div>
      )}
    </>
  );
}
