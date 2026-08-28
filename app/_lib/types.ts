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
  /** The Matterport pin this entry came from. The model is the source of truth. */
  tagId: string;
  level: MallLevel;
  description: string;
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
