/**
 * Makes a same-page hash link actually scroll.
 *
 * `<Link href="/#visites">` clicked while already on `/` is a navigation to
 * the route you are already on. The App Router has nothing to push, so it
 * does nothing at all — and clicking it a second time cannot even fire, since
 * the URL has not changed. The link looked dead, and it was.
 *
 * So when the path already matches, the anchor is handled here instead: find
 * the target, scroll to it, and write the hash into the address bar without a
 * navigation. When the path does not match there is real routing to do, and
 * this stands aside and lets the router do it.
 *
 * scrollIntoView honours scroll-margin-top, which is how the target clears
 * the sticky header — the sections carry `scroll-mt-28` for exactly this, and
 * a hand-rolled scrollTo would have to know the header's height to match it.
 */
export function scrollToHash(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  pathname: string,
) {
  const [path, hash] = href.split("#");
  if (!hash) return;
  if (pathname !== (path || "/")) return;

  const target = document.getElementById(hash);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", href);
}
