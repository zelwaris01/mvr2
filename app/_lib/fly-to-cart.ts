/**
 * Sends a copy of the product image arcing into the basket button.
 *
 * The move a shop lives or dies on. Adding something to a basket is otherwise
 * invisible — a number in the corner changes and you have to notice it — so the
 * product is thrown to where it went. It also solves a real problem: the basket
 * button is at the top of the page and the card might be a thousand pixels
 * down, and this is what connects the two.
 *
 * A FLIP: measure the card image, measure the target, clone the image, then
 * animate the clone between the two rectangles. The clone is `position: fixed`
 * and outside the React tree, so nothing re-renders and no layout is touched —
 * only `transform` and `opacity`, both of which the compositor handles.
 *
 * The arc is the detail worth keeping. A straight line reads as a slide; the
 * midpoint keyframe lifts the clone above the chord between start and finish,
 * so it travels like something thrown. It shrinks and fades as it goes, so it
 * appears to recede into the button rather than crash into it.
 *
 * Returns without doing anything when motion is reduced, when the source or
 * target is missing, or when the browser lacks the Web Animations API — in
 * every case the basket still updates, because this is decoration and the
 * caller has already committed the state.
 */
export function flyToCart(source: HTMLElement | null): void {
  if (typeof window === "undefined" || !source) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const image = source.querySelector("img");
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!image || !target || typeof image.animate !== "function") return;

  const from = image.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (!from.width || !to.width) return;

  const clone = document.createElement("img");
  clone.src = image.currentSrc || image.src;
  clone.alt = "";
  clone.className = "flyer";
  clone.style.left = `${from.left}px`;
  clone.style.top = `${from.top}px`;
  clone.style.width = `${from.width}px`;
  clone.style.height = `${from.height}px`;
  document.body.appendChild(clone);

  // Travel measured from the centres, since the clone shrinks about its own.
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  // The lift: a quarter of the vertical distance, and never less than 60px, so
  // a card already near the header still gets a visible arc.
  const lift = Math.max(60, Math.abs(dy) * 0.25);

  const animation = clone.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1, offset: 0 },
      {
        transform: `translate(${dx * 0.5}px, ${dy * 0.5 - lift}px) scale(0.55)`,
        opacity: 0.95,
        offset: 0.55,
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.12)`,
        opacity: 0,
        offset: 1,
      },
    ],
    { duration: 780, easing: "cubic-bezier(.32,.72,.35,1)", fill: "forwards" },
  );

  animation.onfinish = () => {
    clone.remove();
    // The button answers: one pulse of brass, so the arrival is acknowledged
    // at the destination and not only at the source.
    target.classList.add("cart-ring");
    window.setTimeout(() => target.classList.remove("cart-ring"), 700);
  };

  // If the tab is hidden mid-flight the animation may never finish, and a
  // fixed-position clone left on the page would sit over the content.
  animation.oncancel = () => clone.remove();
}
