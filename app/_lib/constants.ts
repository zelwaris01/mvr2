import { STORES } from "./stores-data";

/**
 * The mall's two scans.
 *
 * Smart Mall is not one multi-storey Matterport model — it is two separate
 * spaces, one per level, each with its own sweeps and its own pins. Nine shops
 * plus the carousel are pinned in N0; five more are pinned in N1, and from
 * inside either space the other level does not exist.
 *
 * The tour below still embeds N0 only, which is why five of the fifteen shops
 * in the directory cannot yet be walked to. Switching level means loading the
 * other space, not moving a floor.
 */
export const MATTERPORT_SPACES = {
  N0: "iGiPWMPBMdw",
  N1: "UjnosRzGqQH",
} as const;

export const LEVEL_LABELS = {
  N0: "Rez-de-chaussée",
  N1: "Premier étage",
} as const;

export const MATTERPORT_URL =
  `https://my.matterport.com/show/?m=${MATTERPORT_SPACES.N0}&play=1`;

/**
 * Derived, not typed by hand.
 *
 * This was hardcoded to 8 — the count of a catalogue that no longer exists —
 * and every readout in the app divides by it. The roster now follows the
 * model, so a shop tagged in Workshop must not be able to leave "3/8" on
 * screen.
 */
export const TOTAL_STORES = STORES.length;
