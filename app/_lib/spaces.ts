import { MATTERPORT_SPACES } from "./constants";
import { VR_LISTINGS } from "./vr-data";
import type { SweepParams } from "./visite";

/**
 * Where the 3D scans actually live.
 *
 * Every visit used to be an outbound link with the host's name in it: the
 * reader saw it on hover, in the status bar, in the page source, then in the
 * address bar of a new tab. Visits now open at `/visite/<space>` inside this
 * app, and this module is the only place that knows the real origin.
 *
 * Server-side only — import it from the `/visite` route and nowhere a client
 * component can reach, or the bundler will ship the host and the listing
 * table to the browser. `visite.ts` holds the client-safe half.
 *
 * The id is what travels in the URL, never the URL itself. A route that took
 * a full address and framed it would be an open frame-injection hole: anyone
 * could hand out a link that renders their page wearing this site's header.
 * So the route accepts an opaque id, checks it against the fixed set below,
 * and the address is rebuilt here.
 */

/** The host serving the scans. Named once, on purpose. */
const SCAN_ORIGIN = "https://my.matterport.com";

/**
 * Every space this app is allowed to frame: the two mall levels, plus each
 * space in the MVR World portfolio. Derived, so adding a listing is enough and
 * a stale hand-written list cannot lock out a working visit.
 */
export const KNOWN_SPACES: ReadonlySet<string> = new Set([
  ...Object.values(MATTERPORT_SPACES),
  ...VR_LISTINGS.map((l) => l.spaceId),
]);

export function isKnownSpace(id: string): boolean {
  return KNOWN_SPACES.has(id);
}

/**
 * The address the iframe loads — the one string that still carries the host,
 * built from an id that has already been checked.
 *
 * The player's own branding, title bar and help affordance are switched off,
 * so the frame does not announce whose viewer it is. That is the whole point
 * of the route.
 */
export function embedUrl(spaceId: string, sweep?: SweepParams): string {
  const q = new URLSearchParams({
    m: spaceId,
    play: "1",
    brand: "0",
    title: "0",
    help: "0",
    lang: "fr",
  });
  if (sweep?.ss) q.set("ss", sweep.ss);
  if (sweep?.sr) q.set("sr", sweep.sr);
  return `${SCAN_ORIGIN}/show/?${q.toString()}`;
}
