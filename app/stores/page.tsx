"use client";

import { useMemo, useState } from "react";
import { STORES } from "@/app/_lib/stores-data";
import { StoreCard } from "@/app/_components/StoreCard";
import { SectionTitle } from "@/app/_components/SectionTitle";

/** The pseudo-category that lifts the filter rather than applying one. */
const ALL = "Tout";

/**
 * Built from the roster, not typed by hand: the old list named Chaussures —
 * a category no shop in either scan belongs to — and had no Électronique,
 * Lingerie, Animation or Événement, so four real shops were unreachable by
 * filter. Tag a shop in Workshop and its category appears here on its own.
 *
 * The real categories come first and `Tout` is last. It used to lead the list
 * and be the default, which made the filter look like decoration — the page
 * opened on everything, so the only thing the pills could do was reduce.
 * Leading with a category means the row is doing something the moment the page
 * loads, and seeing everything is a deliberate choice at the end of it.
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
 * Where the page opens: the category holding the most shops.
 *
 * Derived rather than named, so it cannot rot when the roster changes, and the
 * busiest category means the first screen arrives full instead of showing a
 * lone card. Ties break alphabetically, which keeps the choice stable between
 * builds rather than depending on the order the shops happen to be written in.
 */
const DEFAULT_CATEGORY = [...new Set(STORES.map((s) => s.category))]
  .map((cat) => ({ cat, n: countIn(cat) }))
  .sort((a, b) => b.n - a.n || a.cat.localeCompare(b.cat, "fr"))[0].cat;

export default function StoresPage() {
  const [filter, setFilter] = useState(DEFAULT_CATEGORY);

  const shown = useMemo(
    () =>
      filter === ALL ? STORES : STORES.filter((s) => s.category === filter),
    [filter],
  );

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-[34px] pt-10 md:pt-14 pb-16 md:pb-24 flex flex-col gap-6 md:gap-[26px] animate-fade-up">
      <SectionTitle
        eyebrow={
          filter === ALL
            ? `Arribat Center · ${STORES.length} enseignes & espaces`
            : `${filter} · ${shown.length} sur ${STORES.length}`
        }
        action={
          <div className="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-1 px-1 py-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`pill flex-shrink-0 gap-1.5 ${
                  filter === cat ? "pill-on" : "pill-off"
                }`}
              >
                {cat === ALL ? "Tout voir" : cat}
                <span
                  className={`text-[9.5px] tabular-nums ${
                    filter === cat ? "opacity-60" : "opacity-45"
                  }`}
                >
                  {countIn(cat)}
                </span>
              </button>
            ))}
          </div>
        }
      >
        Le répertoire des maisons
      </SectionTitle>

      {/* Three up rather than four: the cards carry a 4:3 photograph with the
          name set over it now, and at a quarter of 1440px that photograph is
          too small to be the reason anyone clicks. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
        {shown.map((store) => (
          <StoreCard key={store.slug} store={store} />
        ))}
      </div>

      {shown.length === 0 && (
        <div className="text-center py-24">
          <p className="font-display text-[22px] text-ink-2">
            Aucune boutique dans cette catégorie
          </p>
          <button onClick={() => setFilter(ALL)} className="btn btn-ghost mt-6">
            Voir toutes les boutiques
          </button>
        </div>
      )}
    </div>
  );
}
