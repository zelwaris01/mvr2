import { STORES } from "./stores-data";

/**
 * The mall's two scans.
 *
 * Arribat Center is not one multi-storey Matterport model — it is two separate
 * spaces, one per level, each with its own sweeps and its own pins. Nine shops
 * plus the carousel are pinned in N0; five more are pinned in N1, and from
 * inside either space the other level does not exist.
 *
 * They are embedded again, though not as the old 360° tour: the two shop links
 * that deep-link into a level now open in the in-app viewer at
 * `/visite/<space>`, which is what keeps the scan host out of the page. They
 * remain the provenance of the roster either way — every shop in
 * `stores-data.ts` is a pin read out of one of these two spaces, and
 * `vr-data.ts` points here to say what the mall is and is not.
 *
 * Both ids changed when the MVR World account moved; the old pair
 * (iGiPWMPBMdw / UjnosRzGqQH) is dead. Note that the new spaces are titled
 * "Le Mall Du Carrousel" and "Street & Sweet Market" on the host, not
 * "Arribat Center" — the scans are of the carrousel level and the market
 * level, which is what this app has always been a directory of.
 */
export const MATTERPORT_SPACES = {
  N0: "dDRtFhAbS72",
  N1: "KtAJAdsWjyU",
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
 * The hero image — the mall as a virtual visit.
 *
 * Not a photograph any more. It is an illustration: a visitor in a headset
 * reaching into a lit pattern, framed by a zellige doorway that opens onto a
 * city at dusk. Supplied by MVR World, which is what makes it usable here —
 * the frame it replaced was a documentary shot of the building, and this one
 * is a picture of what the site actually offers, which is the visit rather
 * than the architecture.
 *
 * It replaces "Arribat Center" by Taha ahh (Wikimedia Commons, CC0). That
 * licence note goes with the file it described; nothing in the tree still
 * carries that image.
 *
 * Self-hosted rather than hotlinked, for the same reason the shop photography
 * is: an origin we do not control is an origin that can move, rate-limit or
 * expire. The 1536 x 1024 source was flattened onto the page ground — it was
 * a PNG with an alpha channel and JPEG has none, so a transparent pixel had
 * to land on something — then re-encoded as progressive mozjpeg q82, 3.8MB
 * down to 395KB, metadata dropped.
 *
 * Note the width. This one is 1536, not the 2400 the old frame carried, so a
 * wide display upscales it. It was kept at native width because resampling up
 * adds no detail — but a larger master, if one exists, is a straight
 * improvement here.
 *
 * To replace it: overwrite `public/arribat/hero.jpg`. Landscape, 2400px wide
 * or more; the Hero crops to `object-cover` at `object-[50%_38%]` and the
 * type occupies the lower third, so keep the subject just above the middle.
 */
export const HERO_PHOTO = "/arribat/hero.jpg";

/**
 * Every photograph the pins carry, across all shops.
 *
 * Derived for the same reason TOTAL_STORES is: this is read out on the home
 * page and must follow the roster, not a number typed once and forgotten.
 */
export const TOTAL_PHOTOS = STORES.reduce((n, s) => n + s.gallery.length, 0);

/**
 * The levels that were actually scanned.
 *
 * Derived from the space table rather than typed as `2`, on the same principle
 * as TOTAL_STORES: the home page reads this out as a claim about the building,
 * so it has to follow the scans. Add a third level and the readout follows.
 */
export const TOTAL_LEVELS = Object.keys(MATTERPORT_SPACES).length;

/**
 * The shops that carry a mark — a photograph from their own pin.
 *
 * The home page ribbon is a parade of brands, and two of the fifteen entries
 * are not brands and have no imagery at all: LES UNIVERS DU CARROUSEL, the
 * mall's animation space, and SUMMER MARKET, an event. Both are real pins and
 * both stay in the directory, where a pin with no photo is stated plainly.
 * They just have nothing to show in a ribbon of shopfronts.
 *
 * Filtered on the gallery rather than by naming the two slugs, so a pin that
 * gains photographs joins the ribbon on its own.
 */
export const BRANDED_STORES = STORES.filter((s) => s.gallery.length > 0);
