import Link from "next/link";
import type { Store } from "@/app/_lib/types";

/**
 * The roster as an endless brass ribbon of shop names.
 *
 * This replaces the thumbnail rail that used to sit in the hero. It carries
 * the same links, but reading the names at display size says "here is the
 * whole mall" faster than fourteen 38px crops could, and it does it without
 * asking the browser for fourteen more images above the fold.
 *
 * The list is rendered twice into one `width: max-content` track. The
 * animation translates exactly -50%, so the second copy lands where the first
 * began and the seam cannot be seen. Hovering pauses it, which is what makes
 * the links actually usable rather than decorative.
 */
export function Marquee({ stores }: { stores: Store[] }) {
  return (
    <div className="marquee border-y border-line py-6 md:py-8">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex items-center shrink-0"
            // The duplicate is scenery, not content: announcing every shop
            // twice is worse for a screen reader than not announcing the
            // ribbon at all, and the directory grid below lists them properly.
            aria-hidden={copy === 1}
          >
            {stores.map((store) => (
              <li key={store.slug} className="flex items-center">
                <Link
                  href={`/stores/${store.slug}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="font-display text-[32px] md:text-[44px] leading-none text-ink-3 hover:text-brass transition-colors px-6 md:px-9 whitespace-nowrap"
                >
                  {store.name}
                </Link>
                <span
                  aria-hidden
                  className="w-1.5 h-1.5 rounded-full bg-brass-line shrink-0"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
