import { STORES } from "./stores-data";

/**
 * The mall's two scans.
 *
 * Arribat Center is not one multi-storey Matterport model — it is two separate
 * spaces, one per level, each with its own sweeps and its own pins. Nine shops
 * plus the carousel are pinned in N0; five more are pinned in N1, and from
 * inside either space the other level does not exist.
 *
 * Nothing embeds them any more — the 360° tour is gone — but they are kept as
 * the provenance of the roster: every shop in `stores-data.ts` is a pin read
 * out of one of these two spaces, and `vr-data.ts` points here to say what the
 * mall is and is not.
 */
export const MATTERPORT_SPACES = {
  N0: "iGiPWMPBMdw",
  N1: "UjnosRzGqQH",
} as const;

export const LEVEL_LABELS = {
  N0: "Rez-de-chaussée",
  N1: "Premier étage",
} as const;

/**
 * Derived, not typed by hand.
 *
 * This was hardcoded to 8 — the count of a catalogue that no longer exists —
 * and every readout in the app divides by it. The roster now follows the
 * model, so a shop tagged in Workshop must not be able to leave "3/8" on
 * screen.
 */
export const TOTAL_STORES = STORES.length;

/**
 * The hero photograph — the Arribat Center atrium.
 *
 * The mall itself, at last: both levels, the pergola, the palms and the
 * shopfronts in one wide daylit frame. It replaces a tight crop of the FACES
 * shopfront, which was the closest thing in the library and was never the
 * building — the shop folders are brand logos, campaign banners and pin
 * crops, and `public/vr` is other buildings entirely.
 *
 * Provenance: "Arribat Center" by Taha ahh, via Wikimedia Commons, released
 * CC0 — public domain, no attribution required and no share-alike to
 * propagate, which is why this one was taken over the two CC BY-SA frames
 * of the same building sitting beside it in the same category.
 *   https://commons.wikimedia.org/wiki/File:Arribat_Center.jpg
 *
 * Self-hosted rather than hotlinked, for the same reason the shop
 * photography is: an origin we do not control is an origin that can move,
 * rate-limit or expire. The 8012 x 4508 original was resampled to 2400 wide
 * and re-encoded as progressive mozjpeg q82 — 8.9MB down to 647KB — and its
 * EXIF orientation was baked in and the metadata dropped.
 *
 * To replace it: overwrite `public/arribat/hero.jpg`. Landscape, 2400px wide
 * or more; the Hero crops to `object-cover` and the type occupies the lower
 * third, so keep the interesting part above the middle.
 */
export const HERO_PHOTO = "/arribat/hero.jpg";

/**
 * Every photograph the pins carry, across all shops.
 *
 * Derived for the same reason TOTAL_STORES is: this is read out on the home
 * page and must follow the roster, not a number typed once and forgotten.
 */
export const TOTAL_PHOTOS = STORES.reduce((n, s) => n + s.gallery.length, 0);
