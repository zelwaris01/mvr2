import Image from "next/image";
import type { Product } from "@/app/_lib/types";
import { formatPrice } from "@/app/_lib/products-demo";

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
 *   · the price sits *on* the image in a frosted pill rather than under the
 *     text. It keeps the text block to exactly two lines, and it puts the one
 *     number a shopper looks for in the same place on every card.
 *
 * Not a link. There are no product pages to link to, so the card carries the
 * shop's hover polish without pretending to be a destination.
 */
export function ProductCard({
  product,
  fallbackLetter,
}: {
  product: Product;
  /** Shown when the pin carries no photography at all. */
  fallbackLetter: string;
}) {
  return (
    <article className="group flex flex-col gap-2.5">
      <div className="plate sheen lift relative aspect-[4/5] rounded-xl border border-line group-hover:border-brass-line overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover opacity-[.88] group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface-2">
            <span className="font-display text-[34px] leading-none text-brass">
              {fallbackLetter}
            </span>
          </div>
        )}

        <div className="brass-glow" />

        <span className="absolute right-2.5 bottom-2.5 glass rounded-full px-2.5 py-1.5 text-[11px] font-semibold leading-none text-ink tabular-nums">
          {formatPrice(product.price)}
        </span>
      </div>

      {/* Two lines, always. See the note on shape above. */}
      <div className="flex flex-col gap-1.5 px-0.5">
        <span className="font-display text-[15px] leading-none text-ink truncate">
          {product.name}
        </span>
        <span className="text-[11px] text-ink-3 leading-none truncate">
          {product.variant}
        </span>
      </div>
    </article>
  );
}
