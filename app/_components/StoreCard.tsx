import Link from "next/link";
import Image from "next/image";
import type { Store } from "@/app/_lib/types";
import { LEVEL_LABELS } from "@/app/_lib/constants";
import { formatPrice, shelfSummary } from "@/app/_lib/products-demo";

/**
 * One shop in the directory.
 *
 * ── What changed, and why ──
 *
 * The old card was a 132px letterbox, a serif name, a photo count and a strip
 * of three thumbnails. It was neat and it said nothing: "4 photos" is a fact
 * about our scan, not a reason to open a shop. It read as basic because it
 * was — a database row with a border.
 *
 * This one is built the other way round, from what a shopper is deciding:
 *
 *   · the photograph is the card, at 4:3 and full-bleed rather than inset in
 *     padding, with the name set over it. A shopfront is the thing worth
 *     looking at, so it gets the room;
 *   · the facts underneath are the shelf, not the scan — how many articles,
 *     and the cheapest one. That is what "dès 149 DH" is doing there;
 *   · a reduction on the shelf surfaces here as a clay flag, so the directory
 *     shows where the sales are without being opened;
 *   · the three thumbnails are gone. They were a second, smaller gallery
 *     competing with the main image for the same glance.
 *
 * The height is fixed by the 4:3 plate plus a single-line footer, so a grid of
 * these lines up whatever the name length — the same discipline the product
 * cards use.
 */
export function StoreCard({ store }: { store: Store }) {
  const heroImage = store.gallery[0];
  const shelf = shelfSummary(store);

  return (
    <Link
      href={`/stores/${store.slug}`}
      className="card card-link lift group flex flex-col h-full overflow-hidden"
    >
      {/* ── The shopfront ── */}
      <div className="plate sheen relative aspect-[4/3] w-full">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={store.name}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[44px] leading-none text-brass">
              {store.name.charAt(0)}
            </span>
          </div>
        )}

        <div className="brass-glow" />

        {/* Scrim under the name only — enough for the type, not so much that
            it dims the photograph it is sitting on. */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.92)] via-[rgba(6,5,5,.45)] to-transparent" />

        <span className="absolute left-3 top-3 tag">{store.category}</span>

        {shelf.bestDiscount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-clay text-bg text-[9.5px] font-bold leading-none px-2 py-1.5 tabular-nums">
            JUSQU&apos;À −{shelf.bestDiscount}%
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="font-display text-[21px] leading-none text-[#f4f0e9] truncate">
              {store.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[rgba(244,240,233,.62)] leading-none">
              {LEVEL_LABELS[store.level]}
            </span>
          </div>

          {/* Slides in on hover on a pointer device; always visible otherwise,
              since a touch screen never gets the hover. */}
          <span
            aria-hidden
            className="hidden sm:grid w-8 h-8 rounded-full border border-[rgba(244,240,233,.3)] place-items-center text-[#f4f0e9] text-[13px] flex-shrink-0 opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
          >
            →
          </span>
        </div>
      </div>

      {/* ── The shelf, in one line ── */}
      <div className="flex items-baseline justify-between gap-3 px-4 py-3.5">
        <span className="text-[12.5px] text-ink-2 leading-none">
          <span className="text-ink-3">dès </span>
          <span className="font-semibold text-brass tabular-nums">
            {formatPrice(shelf.from)}
          </span>
        </span>
        <span className="text-[11px] text-ink-3 leading-none tabular-nums">
          {shelf.count} articles
        </span>
      </div>
    </Link>
  );
}
