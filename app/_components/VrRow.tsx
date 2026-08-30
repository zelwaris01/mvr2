"use client";

import type { VrCardListing } from "@/app/_lib/types";
import { useLocale } from "@/app/_lib/i18n";
import { VrPanel } from "@/app/_components/VrPanel";

/**
 * One category of virtual visits: a feature panel and the rest as tiles.
 *
 * ── Why not sliders ──
 *
 * This replaced one slider per category, which was the wrong shape for the
 * data. Three of the five categories hold exactly two spaces, and two panels
 * can only overflow a track if each is more than half its width — so those
 * shelves could never scroll, and showed a row with no pagers, no rail and a
 * lot of air to the right. A slider that cannot slide is a control that lies.
 *
 * ── How a row always fills ──
 *
 * Twelve columns, two rows of equal height, and spans that answer to the
 * count. The feature always takes the left half across both rows; the tiles
 * divide the right half:
 *
 *   2 spaces   feature 6 x 2   +  one tile 6 x 2      side by side, both tall
 *   3 spaces   feature 6 x 2   +  two tiles 6 x 1     stacked on the right
 *   4 spaces   feature 6 x 2   +  two tiles 3 x 1     a pair, then one wide
 *                              +  one tile  6 x 1
 *
 * Every arrangement lands on exactly twelve columns by two rows, so no
 * category leaves a hole and none needs a filler. Five or more in a category
 * would spill to a third row, which the grid handles on its own — the spans
 * below simply stop being optimal, and that is the moment to revisit this.
 *
 * A server component: the row is pure layout and the panels only need a click,
 * so none of this arithmetic ships to the browser.
 */
export function VrRow({
  category,
  listings,
  order,
}: {
  category: string;
  listings: VrCardListing[];
  /** 1-based position of the row, shown as the brass 01/02/03 marker. */
  order: number;
}) {
  const { t } = useLocale();
  const [feature, ...tiles] = listings;
  if (!feature) return null;

  /** The span a tile takes, given how many tiles share the right half. */
  const tileClass = (i: number) => {
    if (tiles.length === 1) return "md:col-span-6 md:row-span-2";
    if (tiles.length === 2) return "md:col-span-6";
    // Three: a pair across the top, then one spanning the width beneath.
    return i < 2 ? "md:col-span-3" : "md:col-span-6";
  };

  return (
    <section
      aria-label={t("visits.title") + " — " + t("vcat." + category)}
      className="flex flex-col gap-4"
    >
      {/* ── Head ── */}
      <div className="flex items-baseline gap-3 min-w-0">
        <span className="eyebrow flex-shrink-0 tabular-nums">
          {String(order).padStart(2, "0")}
        </span>
        <span aria-hidden className="h-px w-5 bg-brass-line flex-shrink-0" />
        <h3 className="font-display text-[24px] md:text-[32px] leading-none text-ink truncate">
          {t("vcat." + category)}
        </h3>
        <span className="text-[13px] uppercase tracking-[0.14em] text-ink-3 tabular-nums flex-shrink-0">
          {listings.length} espace{listings.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* ── The row ──
          One column on a phone, where the spans are meaningless and each panel
          simply takes its own height. */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:auto-rows-[168px] lg:auto-rows-[186px]">
        <div className="h-[248px] md:h-auto md:col-span-6 md:row-span-2">
          <VrPanel listing={feature} index={0} feature />
        </div>

        {tiles.map((listing, i) => (
          <div
            key={listing.slug}
            className={`h-[168px] md:h-auto ${tileClass(i)}`}
          >
            <VrPanel listing={listing} index={i + 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
