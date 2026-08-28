/**
 * In-app visit URLs. Pure string work, no data imports.
 *
 * Kept separate from `spaces.ts` on purpose. `spaces.ts` knows the scan host
 * and reads the listings to build its allowlist, and VrCard — a client
 * component — only needs to build a path. If VrCard imported that module, the
 * bundler would follow the import and ship both the host and the full listing
 * table to the browser, which is exactly what routing visits through this app
 * was meant to stop. Nothing here imports anything.
 */

/** Camera state carried by the two deep-linked mall sweeps. */
export type SweepParams = { ss?: string; sr?: string };

/** The in-app path for a space. This is the address a visitor sees. */
export function visitePath(spaceId: string, sweep?: SweepParams): string {
  const q = new URLSearchParams();
  if (sweep?.ss) q.set("ss", sweep.ss);
  if (sweep?.sr) q.set("sr", sweep.sr);
  const qs = q.toString();
  return `/visite/${spaceId}${qs ? `?${qs}` : ""}`;
}

/**
 * Rewrites one of the mall's own links for display.
 *
 * The shop entries in `stores-data.ts` are copied off the pins verbatim, and
 * two of them are deep links into a mall level rather than a brand's site.
 * Those two are pulled back to the in-app viewer; every other link is a real
 * outbound link to a brand and is handed back untouched.
 *
 * `allowed` is passed in rather than imported so this stays data-free — and it
 * matches on the space id, never the hostname, so a link is only rewritten
 * when its target is a space this app can actually serve.
 */
export function rewriteLink(
  href: string,
  allowed: Iterable<string>,
): { href: string; external: boolean } {
  // Already one of ours. The two mall deep links are stored as in-app paths
  // rather than showcase URLs, so that the scan host does not travel in the
  // client bundle — they arrive here needing no rewrite, only the right kind
  // of anchor.
  if (href.startsWith("/")) return { href, external: false };

  let url: URL;
  try {
    url = new URL(href);
  } catch {
    // Neither absolute nor rooted — hand it back and let the browser decide.
    return { href, external: true };
  }

  const id = url.searchParams.get("m");
  if (!id || !new Set(allowed).has(id)) return { href, external: true };

  return {
    href: visitePath(id, {
      ss: url.searchParams.get("ss") ?? undefined,
      sr: url.searchParams.get("sr") ?? undefined,
    }),
    external: false,
  };
}
