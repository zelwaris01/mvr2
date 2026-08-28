"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { VrCardListing } from "@/app/_lib/types";
import { visitePath } from "@/app/_lib/visite";

/**
 * One virtual visit from the MVR World portfolio.
 *
 * A Link, and no new tab. This was an outbound anchor carrying the scan
 * host's address, which the reader saw on hover and again in the address bar
 * once the tab opened. It now goes to `/visite/<space>`, where the same scan
 * is framed inside this app — the visit is unchanged, the route it arrives
 * through is ours. `listing.href` is kept in the data as provenance and as
 * what the thumbnail refresh reads; nothing renders it any more.
 *
 * Thumbnails are local files and every listing has one. The onError path stays
 * as a safety net in case a file goes missing — it falls back to a lettered
 * plate, so a broken frame cannot reach the page.
 */
export function VrCard({ listing, index }: { listing: VrCardListing; index: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href={visitePath(listing.spaceId)}
      className="group flex flex-col gap-3 h-full"
    >
      <div className="plate sheen lift relative aspect-[4/5] rounded-xl border border-line group-hover:border-brass-line overflow-hidden">
        {failed ? (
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
    </Link>
  );
}
