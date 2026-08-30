"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { VrCardListing } from "@/app/_lib/types";
import { visitePath } from "@/app/_lib/visite";
import { useLocale } from "@/app/_lib/i18n";

/**
 * One virtual visit, as a panel that fills whatever cell it is given.
 *
 * Unlike the card it replaces, this has no aspect ratio of its own. The row
 * grid decides the shape — a feature is twice the height of a tile and half
 * the width of the row — and the panel fills it, with the photograph absolute
 * behind and the type absolute in front. That is what lets a category of two
 * and a category of four both fill their row exactly.
 *
 * `feature` is not just "bigger". It gets the category chip, a headline that is
 * allowed to wrap onto two lines, and the arrow, because it is the one panel in
 * the row carrying the row's identity. Tiles stay to a single truncated line so
 * they cannot push the type off their own cell.
 */
export function VrPanel({
  listing,
  index,
  feature = false,
}: {
  listing: VrCardListing;
  /** Position within its category — the numbering restarts per row. */
  index: number;
  feature?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const { locale, t } = useLocale();

  return (
    // The group is the wrapper, not the panel — see StoreCard. A panel that
    // lifts out from under the pointer un-hovers itself and shakes.
    <div className="group relative h-full">
      <Link
        href={visitePath(listing.spaceId)}
        className="plate sheen lift relative block h-full overflow-hidden rounded-xl border border-line group-hover:border-brass-line"
      >
        {failed ? (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[40px] leading-none text-brass">
              {listing.title.charAt(0)}
            </span>
          </div>
        ) : (
          <Image
            src={listing.thumb}
            alt={listing.title}
            fill
            quality={90}
            onError={() => setFailed(true)}
            className="object-cover group-hover:scale-[1.04] transition-transform duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]"
            sizes={
              feature
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 25vw"
            }
          />
        )}

        <div className="brass-glow" />

        {/* Scrim. Deeper under a feature because it carries more type. */}
        <div
          className={`absolute inset-0 pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.94)] to-transparent ${
            feature
              ? "via-[rgba(6,5,5,.34)] via-55%"
              : "via-[rgba(6,5,5,.3)] via-70%"
          }`}
        />

        <span className="absolute left-3 top-3 tag tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>

        {feature && (
          <span className="absolute right-3 top-3 tag">{t("vcat." + listing.category)}</span>
        )}

        <div
          className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${
            feature ? "p-5 md:p-6" : "p-3.5"
          }`}
        >
          <div className="flex flex-col gap-2 min-w-0">
            <span
              className={
                feature
                  ? "font-display text-[24px] md:text-[40px] leading-[1.04] text-[#f4f0e9] text-balance"
                  : "font-display text-[17px] leading-[1.15] text-[#f4f0e9] truncate"
              }
            >
              {listing.title}
            </span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-[rgba(244,240,233,.62)] leading-none truncate">
              {locale === "en" ? listing.subtitleEn : listing.subtitle}
            </span>
          </div>

          {feature && (
            <span
              aria-hidden
              className="hidden sm:grid w-9 h-9 rounded-full border border-[rgba(244,240,233,.32)] place-items-center text-[#f4f0e9] text-[13px] flex-shrink-0 transition-all duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:bg-[#f4f0e9] group-hover:text-[#14120f] group-hover:border-[#f4f0e9]"
            >
              →
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
