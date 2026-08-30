"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { STORES } from "@/app/_lib/stores-data";
import { StoreCard } from "@/app/_components/StoreCard";
import { SectionTitle } from "@/app/_components/SectionTitle";
import { Reveal } from "@/app/_components/Reveal";
import { Tilt } from "@/app/_components/Tilt";
import { useLocale } from "@/app/_lib/i18n";

/** The pseudo-category that lifts the filter rather than applying one. */
const ALL = "Tout";

/**
 * Built from the roster, not typed by hand: the old list named Chaussures — a
 * category no shop in either scan belongs to — and had no Électronique,
 * Lingerie, Animation or Événement, so four real shops were unreachable by
 * filter. Tag a shop in Workshop and its category appears here on its own.
 *
 * Real categories first, `Tout` last — its position in the row, not its
 * standing as a default. Which of them opens is the caller's to say: see
 * `openOnAll`.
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
 * The fallback opening category: the one holding the most shops.
 *
 * Derived rather than named, so it cannot rot as the roster changes, and the
 * busiest category means the first screen arrives full instead of showing a
 * lone card. Ties break alphabetically, which keeps the choice stable between
 * builds rather than depending on the order shops happen to be written in.
 *
 * Only used where the caller has not asked to open on everything.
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
 * `allHref` is what "Tout voir" does. Given one, the pill becomes a link out
 * to the full directory; without it, it clears the filter in place like every
 * other pill.
 *
 * `openOnAll` is where the grid starts. It used to open on the busiest
 * category everywhere, on the reasoning that a filter row which changes
 * nothing on arrival looks like decoration. The landing page wants the
 * opposite: every shop on screen first, and the pills there to narrow it.
 *
 * The two do not combine. A grid that opens on everything needs "Tout voir"
 * to be the way back to everything, and a link cannot be that — narrow to a
 * category and the only pill that would restore the full set navigates away
 * instead. So the landing page now passes `openOnAll` and no `allHref`.
 */
export function StoreDirectory({
  title,
  allHref,
  openOnAll = false,
}: {
  title: React.ReactNode;
  /** When set, "Tout voir" navigates here instead of clearing the filter. */
  allHref?: string;
  /** Open showing every shop rather than the busiest category. */
  openOnAll?: boolean;
}) {
  const { t } = useLocale();
  const opening = openOnAll ? ALL : DEFAULT_CATEGORY;
  const [filter, setFilter] = useState(opening);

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
              ? t("dir.countAll", { n: STORES.length })
              : t("dir.countFiltered", {
                  x: t("cat." + filter),
                  n: shown.length,
                  total: STORES.length,
                })
          }
          action={
            <div className="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-1 px-1 py-1">
              {CATEGORIES.map((cat) =>
                cat === ALL && allHref ? (
                  <Link key={cat} href={allHref} className={pillClass(cat)}>
                    {t("dir.all")}
                    {count(cat)}
                  </Link>
                ) : (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    aria-pressed={filter === cat}
                    className={pillClass(cat)}
                  >
                    {cat === ALL ? t("dir.all") : t("cat." + cat)}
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
            {t("dir.empty")}
          </p>
          <button
            onClick={() => setFilter(opening)}
            className="btn btn-ghost mt-6"
          >
            {t("dir.back", {
              x: opening === ALL ? t("dir.backAll") : t("cat." + opening),
            })}
          </button>
        </div>
      )}
    </>
  );
}
