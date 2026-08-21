"use client";

import { useState } from "react";
import Image from "next/image";
import type { VrListing } from "@/app/_lib/types";
import { vrThumb } from "@/app/_lib/vr-data";

/**
 * One virtual visit from the MVR World portfolio.
 *
 * A plain anchor, not a Link: these spaces live on Matterport, not in this app,
 * so the card leaves the site and says so by opening a new tab.
 *
 * The thumbnail is fetched by space id and a few spaces do not have one. Rather
 * than carrying a hand-maintained list of which, the card watches for the load
 * to fail and swaps in a lettered plate — so a space that gains a thumbnail
 * later starts showing it with no code change, and one that loses it degrades
 * instead of rendering a broken frame.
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
        {failed ? (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[34px] leading-none text-brass">
              {listing.title.charAt(0)}
            </span>
          </div>
        ) : (
          <Image
            src={vrThumb(listing.spaceId)}
            alt={listing.title}
            fill
            // Through the optimizer, not direct: 23 parallel hits on
            // my.matterport.com stall behind the browser's per-host limit and
            // seven of them never settled — and a stalled image never fires
            // onError, so those cards sat blank forever rather than falling
            // back. Server-side it is one cached fetch per space.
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
