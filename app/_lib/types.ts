// ---- Store ----

/**
 * A call to action carried by the shop's own Matterport pin — "Acheter en
 * ligne", "Offrez un Chèque Cadeau", an Instagram page. Kept verbatim: these
 * are the mall's links, not ours.
 */
export interface StoreLink {
  label: string;
  href: string;
}

/**
 * Which scan a shop sits in. Arribat Center is not one multi-storey model but two
 * separate ones, so the level is a property of the shop, not of a floor index.
 */
export type MallLevel = "N0" | "N1";

export interface Store {
  slug: string;
  name: string;
  level: MallLevel;
  description: string;
  /** The same note in English. Written beside the French, never derived. */
  descriptionEn: string;
  category: string;
  /**
   * The photos the pin carries, in the model's own order — the first is
   * usually the brand's logo. Two pins carry none, so this can be empty.
   */
  gallery: string[];
  links: StoreLink[];
}

// ---- Virtual visits (MVR World portfolio) ----

/**
 * A Matterport space published by MVR World, outside this mall.
 *
 * Deliberately not a Store: it has no pin and no level, because it is not
 * part of Arribat Center. It is a link out to another visit.
 */
export interface VrListing {
  slug: string;
  title: string;
  subtitle: string;
  /** The same line in English. Titles are proper names and are not translated. */
  subtitleEn: string;
  category: string;
  /**
   * Local copy of the space's Matterport thumbnail. Local because a
   * render-time fetch cost a request per card on every page load. Never null:
   * the only entries that lacked one were the four deleted spaces — see
   * vr-data.ts.
   */
  thumb: string;
  /** Matterport space id. Kept so the thumbnail can be re-fetched. */
  spaceId: string;
  /** The showcase URL exactly as the source site links it. */
  href: string;
}

/**
 * The fields a visit card actually renders.
 *
 * Deliberately without `href`. VrCard is a client component, and React
 * serialises a client component's props into the page so it can hydrate —
 * which quietly put all sixteen showcase URLs, host and all, into the HTML of
 * the home page even after nothing rendered them. Passing this projection
 * instead keeps the scan host out of the document; `href` stays in the data,
 * server-side, as provenance.
 */
export type VrCardListing = Pick<
  VrListing,
  "slug" | "title" | "subtitle" | "subtitleEn" | "category" | "thumb" | "spaceId"
>;

// ---- Products (placeholder — see products-demo.ts) ----

/**
 * One product on a boutique page.
 *
 * Invented, every one of them. The type lives here with the real ones because
 * the cards are ordinary components, but the data behind it is set dressing —
 * `products-demo.ts` explains what that means and how to make it real.
 */
export interface Product {
  id: string;
  name: string;
  /** The line under the name: material, size, count — whatever fits. */
  variant: string;
  /** Dirhams, whole — what it costs today. Formatted by formatPrice. */
  price: number;
  /**
   * Set together, or not at all: the price before the reduction and the
   * percentage off. Roughly a third of the shelf carries them, decided by a
   * hash of the product id so the same items are always the reduced ones.
   */
  oldPrice?: number;
  discountPct?: number;
  /**
   * Borrowed from the shop's own gallery, so the shelf looks like the shop.
   * Undefined for the two pins that carry no photography, where the card
   * falls back to a lettered plate.
   */
  image?: string;
}
