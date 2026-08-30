"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Product } from "@/app/_lib/types";
import { formatPrice } from "@/app/_lib/products-demo";
import { useLocale } from "@/app/_lib/i18n";
import { useCart } from "@/app/_lib/cart";
import { flyToCart } from "@/app/_lib/fly-to-cart";

/**
 * One product on a boutique page.
 *
 * ── The shape ──
 *
 * The geometry is fixed, not merely tidy, because a shelf reads as a shelf
 * only when the cards agree:
 *
 *   · a 4:5 portrait plate, the same ratio the visit cards use, so a boutique
 *     page and the home page look like one product rather than two;
 *   · the name and the variant are each clamped to a single line. This is the
 *     part that matters most. Left to wrap, "Soutien-gorge sans couture" takes
 *     two lines while "Éclair chocolat" takes one, and a four-up grid ends up
 *     with a ragged baseline and cards of two different heights. Truncating
 *     costs a few long names their tail and buys every card an identical
 *     height, which is what makes the grid look deliberate;
 *   · everything else lives *on* the plate — the reduction badge, the price,
 *     the add button. That is the rule that holds the shape: a struck-through
 *     old price or a full-width "Ajouter" bar under the text would have made
 *     reduced cards taller than the rest and undone the whole point. The text
 *     block below the image is two lines on every card, always.
 */
export function ProductCard({
  product,
  storeSlug,
  storeName,
}: {
  product: Product;
  storeSlug: string;
  storeName: string;
}) {
  const { add } = useCart();
  const { t } = useLocale();
  const [justAdded, setJustAdded] = useState(false);
  const plate = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear a pending flash on unmount, or filtering the grid while the tick is
  // showing leaves a timer writing to a card that no longer exists.
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const onAdd = () => {
    add({
      id: product.id,
      name: product.name,
      variant: product.variant,
      price: product.price,
      image: product.image,
      storeSlug,
      storeName,
    });

    // Thrown from the plate to the basket button. Decoration only, and it
    // runs after the state is already committed, so a browser that cannot do
    // it loses the flourish and nothing else.
    flyToCart(plate.current);

    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1300);
  };

  return (
    <article className="group flex flex-col gap-2.5">
      <div
        ref={plate}
        className="plate sheen lift relative aspect-[4/5] rounded-xl border border-line group-hover:border-brass-line overflow-hidden"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover opacity-[.88] group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[40px] leading-none text-brass">
              {storeName.charAt(0)}
            </span>
          </div>
        )}

        <div className="brass-glow" />

        {/* Reduction. Clay rather than brass: brass is the house colour and is
            already on the price, the border and the eyebrow, so a sale sticker
            in the same tone stops being a signal. */}
        {product.discountPct !== undefined && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-clay text-[11px] font-bold leading-none text-bg px-2 py-1.5 tabular-nums">
            −{product.discountPct}%
          </span>
        )}

        {/* Price. The old price rides inside the same pill so a reduced card
            stays exactly as tall as the rest. */}
        <span className="absolute right-2.5 bottom-2.5 glass rounded-full pl-2.5 pr-2.5 py-1.5 flex items-baseline gap-1.5 leading-none">
          {product.oldPrice !== undefined && (
            <s className="text-[11px] text-ink-3 tabular-nums decoration-clay">
              {formatPrice(product.oldPrice)}
            </s>
          )}
          <span className="text-[13px] font-semibold text-ink tabular-nums">
            {formatPrice(product.price)}
          </span>
        </span>

        {/* Add. Always present rather than hover-only: on a touch screen there
            is no hover, and this is the one control on the card. */}
        <button
          onClick={onAdd}
          aria-label={t("cart.add", { x: product.name })}
          className={`absolute left-2.5 bottom-2.5 w-8 h-8 rounded-full grid place-items-center border transition-all duration-[180ms] ease-[cubic-bezier(.16,1,.3,1)] ${
            justAdded
              ? "bg-brass border-brass text-on-brass scale-105"
              : "bg-fill border-transparent text-on-fill hover:bg-brass hover:text-on-brass active:scale-95"
          }`}
        >
          {justAdded ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
        </button>
      </div>

      {/* Two lines, always. See the note on shape above. */}
      <div className="flex flex-col gap-1.5 px-0.5">
        <span className="font-display text-[17px] leading-none text-ink truncate">
          {product.name}
        </span>
        <span className="text-[13px] text-ink-3 leading-none truncate">
          {product.variant}
        </span>
      </div>
    </article>
  );
}
