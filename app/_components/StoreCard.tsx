"use client";

import Link from "next/link";
import { useLocale } from "@/app/_lib/i18n";
import Image from "next/image";
import type { Store } from "@/app/_lib/types";
import { LEVEL_LABELS } from "@/app/_lib/constants";
import { formatPrice, shelfSummary } from "@/app/_lib/products-demo";
import { SHOP_HERO } from "@/app/_lib/shop-heroes";

/**
 * One shop in the directory.
 *
 * ── Why the image is fitted, not cropped ──
 *
 * The cards looked pixelated, and there were two reasons. The first was the
 * source: they used `gallery[0]`, which is usually the brand's logo as stored
 * on the pin, and some of those are tiny — DUO ZOU LU's was 239 × 82 stretched
 * across a 450px card. `shop-heroes.ts` fixes that by picking the best frame
 * each shop actually has.
 *
 * The second is that `object-cover` cannot win here. These frames are logos,
 * banners and portraits — 4:5, 1:1, 11:1 — and a 4:3 card can only crop them,
 * which cuts the edges off a logo, or scale them up, which is what softened
 * them. So the image is `object-contain`: the whole frame, at its own aspect,
 * fitted inside the card and never enlarged past what the file holds.
 *
 * Fitting leaves space around the image, and empty space would look like a
 * mistake. The gap is filled with the same photograph again — cover-cropped,
 * heavily blurred and dimmed — so every card is full edge to edge and the
 * surround always agrees with the subject's own colours. The backdrop is
 * requested at 48px wide, because it is blurred beyond recognition and asking
 * for more would be paying for detail nobody can see.
 *
 * The height is fixed by the 4:3 plate plus a one-line footer, so a grid lines
 * up whatever the name length — the discipline the product cards use.
 */
export function StoreCard({ store }: { store: Store }) {
  const { t } = useLocale();
  // The measured pick, falling back to the pin's own first frame if a shop is
  // ever added to the roster before the heroes are regenerated.
  const hero = SHOP_HERO[store.slug] ?? store.gallery[0];
  const shelf = shelfSummary(store);

  return (
    // The group is the wrapper, not the card. The card lifts 12px on hover,
    // and a hover target that moves out from under the pointer un-hovers
    // itself, drops back, re-hovers and oscillates — a 12px band along the
    // bottom edge where the card vibrates. The wrapper stays put and owns the
    // hover, so the state cannot flicker no matter how far the card travels.
    <div className="group relative h-full">
      <Link
        href={`/stores/${store.slug}`}
        className="card card-link lift flex flex-col h-full overflow-hidden"
      >
        <div className="sheen relative aspect-[4/3] w-full bg-surface-1">
          {hero ? (
            <>
              {/* Backdrop — the same frame, unrecognisable on purpose. */}
              <Image
                src={hero}
                alt=""
                aria-hidden
                fill
                quality={75}
                className="object-cover scale-125 blur-2xl opacity-40 saturate-150"
                sizes="48px"
              />

              {/* Subject — whole, at its own aspect, never upscaled. */}
              <Image
                src={hero}
                alt={store.name}
                fill
                quality={90}
                className="object-contain p-4 pb-14 drop-shadow-[0_8px_24px_rgba(0,0,0,.45)] group-hover:scale-[1.03] transition-transform duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-[56px] leading-none text-brass">
                {store.name.charAt(0)}
              </span>
            </div>
          )}

          {/* Scrim under the name only — enough for the type to read, not so
            much that it dims the picture it sits on. */}
          <div className="absolute inset-x-0 bottom-0 h-[52%] pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.94)] via-[rgba(6,5,5,.5)] to-transparent" />

          <span className="absolute left-3 top-3 tag">{store.category}</span>

          {shelf.bestDiscount > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-clay text-bg text-[11px] font-bold leading-none px-2 py-1.5 tabular-nums">
              JUSQU&apos;À −{shelf.bestDiscount}%
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="font-display text-[24px] leading-none text-[#f4f0e9] truncate">
                {store.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[rgba(244,240,233,.62)] leading-none">
                {LEVEL_LABELS[store.level]}
              </span>
            </div>

            <span
              aria-hidden
              className="hidden sm:grid w-8 h-8 rounded-full border border-[rgba(244,240,233,.3)] place-items-center text-[#f4f0e9] text-[13px] flex-shrink-0 opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)]"
            >
              →
            </span>
          </div>
        </div>

        {/* ── The shelf, in one line ── */}
        <div className="flex items-baseline justify-between gap-3 px-4 py-3.5">
          <span className="text-[17px] text-ink-2 leading-none">
            <span className="text-ink-3">{t("dir.from")}</span>
            <span className="font-semibold text-brass tabular-nums">
              {formatPrice(shelf.from)}
            </span>
          </span>
          <span className="text-[13px] text-ink-3 leading-none tabular-nums">
            {t("dir.articles", { n: shelf.count })}
          </span>
        </div>
      </Link>
    </div>
  );
}
