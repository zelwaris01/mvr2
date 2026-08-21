"use client";

import { useState } from "react";
import Image from "next/image";
import type { VrListing } from "@/app/_lib/types";

/**
 * One virtual visit from the MVR World portfolio.
 *
 * A plain anchor, not a Link: these spaces live on Matterport, not in this app,
 * so the card leaves the site and says so by opening a new tab.
 *
 * Thumbnails are local files. Four spaces have none and carry `thumb: null`,
 * which renders a lettered plate instead. The onError path stays as a safety
 * net in case a file goes missing, so a broken frame cannot reach the page.
 */
export function VrCard({ listing, index }: { listing: VrListing; index: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={listing.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3"
    >
      <div className="plate relative aspect-[4/5] rounded-xl border border-line group-hover:border-brass-line transition-colors overflow-hidden">
        {failed || !listing.thumb ? (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[34px] leading-none text-brass">
              {listing.title.charAt(0)}
            </span>
          </div>
        ) : (
          <Image
            src={listing.thumb}
            alt={listing.title}
            fill
            onError={() => setFailed(true)}
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        )}
        <div className="brass-glow" />

        <span className="absolute left-2.5 top-2.5 tag">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute inset-x-2.5 bottom-2.5 py-1.5 px-2.5 rounded-full glass text-[10px] font-medium text-ink-2 text-center truncate">
          {listing.category}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-[12.5px] font-semibold text-ink leading-[1.25]">
          {listing.title}
        </span>
        <span className="text-[11.5px] text-ink-3 leading-none">
          {listing.subtitle}
        </span>
      </div>
    </a>
  );
}
