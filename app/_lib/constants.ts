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
 * The hero photograph.
 *
 * This wants to be a wide shot of the Arribat Center atrium, and it is not
 * one yet. Nothing in `public/` is the mall: the shop folders hold brand
 * logos, campaign banners and tight shopfront crops lifted from the pins,
 * and `public/vr` holds thumbnails of other buildings entirely. The frame
 * below is a shopfront standing in, and the Hero treats it as texture — a
 * scrim, a vignette and a moving light sit on top of it.
 *
 * To swap it: drop the real photograph at `public/arribat/hero.jpg` and
 * point this at it. Landscape, 2400px wide or more; the Hero crops to
 * `object-cover` and the type occupies the lower third, so give it headroom
 * and keep the interesting part above the middle.
 */
export const HERO_PHOTO = "/shops/faces/01.jpg";

/**
 * Every photograph the pins carry, across all shops.
 *
 * Derived for the same reason TOTAL_STORES is: this is read out on the home
 * page and must follow the roster, not a number typed once and forgotten.
 */
export const TOTAL_PHOTOS = STORES.reduce((n, s) => n + s.gallery.length, 0);
