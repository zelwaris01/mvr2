"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_PHOTO, MATTERPORT_SPACES } from "@/app/_lib/constants";

/**
 * The atrium.
 *
 * A split, not an overlay. The type holds the left of the frame on near-solid
 * ground and the image holds the right, with one horizontal blend carrying you
 * between them. That settles an argument this component kept having with
 * itself: a scrim spread evenly over the whole image made the type merely
 * legible and the picture merely dull, everywhere at once. Concentrated on one
 * side, the same ink buys a headline you can actually read *and* a right half
 * at full colour.
 *
 * Three layers, back to front: the image on a 32s Ken Burns push, two very
 * faint brass auroras, and the type. It used to be six — film grain, ivory
 * light shafts and a pointer-tracked spotlight are gone, and they went for one
 * reason: every one of them was white, and white over a dark blue frame does
 * not read as texture, it reads as haze.
 *
 * A client component for the scroll parallax and the entrance stagger, the
 * latter driven from state rather than a CSS delay so the copy is never
 * invisible if hydration is slow — it starts hidden only *after* React takes
 * over.
 */

/** The four beats, as the strip reads them out. */
const BEATS = ["Explorez", "Découvrez", "Répondez", "Gagnez"];

export function Hero() {
  const plate = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  // One frame after mount, so the transition has a "from" to animate out of.
  useEffect(() => {
    const id = requestAnimationFrame(() => setLit(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Scroll parallax. The photograph rises at 35% of the page's speed, so the
  // hero gains depth as it leaves rather than sliding away as one flat plane.
  // Written straight to the element: this fires on every scroll frame and a
  // re-render per frame is the one thing that would make it stutter.
  useEffect(() => {
    const el = plate.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const apply = () => {
      raf = 0;
      // Clamped at one viewport: past that the hero is off screen, there is
      // nothing to see, and the transform would only keep growing.
      const y = Math.min(window.scrollY, window.innerHeight);
      el.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;

      // The type recedes faster than the photograph, over the first 70% of a
      // viewport, so the two planes separate as the hero leaves.
      const type = copy.current;
      if (type) {
        const exit = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
        type.style.setProperty("--exit", String(exit));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Entrance stagger. Each line waits on the one above it.
  const step = (i: number) =>
    ({
      opacity: lit ? 1 : 0,
      transform: lit ? "none" : "translateY(22px)",
      transition: `opacity .9s var(--ease) ${780 + i * 150}ms,
                   transform .9s var(--ease) ${780 + i * 150}ms`,
    }) as React.CSSProperties;

  return (
    <section className="relative flex flex-col min-h-[86vh] md:min-h-[min(52vw,88vh)] overflow-hidden bg-bg">
      {/* ── 1. The image ──
          Above md the plate is not the section. It is pinned to the right
          edge, given the section's full height, and shaped 3:2 — the image's
          own ratio — so its width follows from its height. object-cover in a
          box that already matches the source crops nothing, and the picture
          is finally whole.

          That is the fix for a hero that felt zoomed. Stretched across the
          full width, the plate was whatever ratio the viewport happened to
          be: on a 1920x724 laptop that is 2.65:1 against a 1.5:1 image, and
          cover answered by throwing away 43% of its height. No object-position
          rescues that — the box was simply the wrong shape. Chasing the ratio
          with the band's height could not work either, because a full-width
          3:2 frame at 1920 wants to be 1280px tall and no hero may be.

          What is left of the section to the left of the plate is page ground,
          which is exactly the split this hero wants: type on ink, image whole.
          On a narrow laptop the plate grows wider than the space and runs off
          the left edge under the blend, which is the right thing to lose.

          Below md there is no split — the plate fills the section and the
          sides crop, since a portrait box against a landscape image has to
          give up something. */}
      <div
        ref={plate}
        className="absolute inset-0 md:left-auto md:right-0 md:w-auto md:aspect-[3/2] will-change-transform"
      >
        <div className="absolute inset-0 ken-burns">
          <Image
            src={HERO_PHOTO}
            alt="Un visiteur casqué en réalité virtuelle, main tendue vers un motif lumineux, devant une porte marocaine en zellige ouverte sur une ville au crépuscule"
            fill
            preload
            className="object-cover object-[50%_38%]"
            sizes="(max-width: 768px) 100vw, 62vw"
          />
        </div>
      </div>

      <div className="aurora" />

      {/* ── 2. The blend ──
          Two of them, because the split only exists on a wide screen. Above md
          the type sits beside the image and the ink runs left to right: solid
          under the headline, gone by 71%, and everything past that is the
          picture at full strength — which is the entire point of concentrating
          it rather than spreading it.

          Below md there is no beside. The type sits on top of the image, so
          the ink runs bottom to top instead and the frame keeps its colour in
          the upper half, where nothing is written. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none md:hidden bg-[linear-gradient(0deg,rgba(11,10,9,.96)_0%,rgba(11,10,9,.9)_34%,rgba(11,10,9,.5)_58%,rgba(11,10,9,.12)_78%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none hidden md:block bg-[linear-gradient(90deg,rgba(11,10,9,.99)_0%,rgba(11,10,9,.97)_22%,rgba(11,10,9,.86)_36%,rgba(11,10,9,.46)_49%,rgba(11,10,9,.12)_61%,transparent_71%)]"
      />

      {/* ── 2b. The ground ──
          Painted over the blend, not under it: the blend is near-opaque on
          the left, so a lattice beneath it would be ink on ink. Its own mask
          stops it before the picture starts. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none hidden md:block zellige"
      />

      {/* ── 3. Type ──
          Centred in what the strip leaves, not pinned to the bottom of it.
          Bottom-pinned with 96px of top padding, the block sat low and left a
          third of the left column as empty black above the headline — dead
          space on the one side of the frame that has no picture to show. The
          padding is now only what keeps the type off the header and the strip;
          the centring does the placing. */}
      <div
        ref={copy}
        className="hero-type relative flex-1 w-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col justify-center py-10 md:py-12"
      >
        {/* ── The headline ──
            Two voices: the roman line states where you are, the italic gold
            lines are the promise. Each rises out of its own clipping box
            rather than fading in as one block — the words arrive from behind
            an edge, which reads as physical instead of as a transition. `lit`
            gates it so the animation starts when React takes over, never
            before.

            "B Clic Hanta Fl Boutique" is 24 characters against a measure of
            about 15, and every entry is its own overflow:hidden box — as one
            entry it would wrap inside that box, shearing the second visual
            line and rising both as one block. Split at the natural break, it
            stays one line per box. */}
        <h1 className="font-display text-ink text-[46px] leading-[.98] sm:text-[56px] md:text-[68px] lg:text-[82px] tracking-[-.015em] max-w-[13ch] md:max-w-[15ch] drop-shadow-[0_2px_30px_rgba(6,5,5,.6)]">
          {["Explorez le mall", "B Clic Hanta", "Fl Boutique"].map((line, i) => (
            <span key={line + i} className="line-clip">
              {lit && (
                <span
                  className={`line-rise ${i > 0 ? "italic text-shimmer" : ""}`}
                  style={{ "--d": `${200 + i * 230}ms` } as React.CSSProperties}
                >
                  {line}
                </span>
              )}
            </span>
          ))}
        </h1>

        {/* Brass on nothing: gold rule, gold type, no fill, and a corner
            radius instead of the full capsule. Filled, it was a slab of gold
            sitting on the picture; outlined, the image reads through it and
            the button still carries the one accent this kit has. */}
        <div style={step(2)} className="mt-9 md:mt-10 flex flex-wrap items-center gap-3">
          <Link
            href={`/visite/${MATTERPORT_SPACES.N0}`}
            className="btn btn-brass-line group/cta"
          >
            Voir la visite virtuelle du mall
            <span
              aria-hidden
              className="inline-block transition-transform duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/cta:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>

      {/* ── 4. The strip ──
          The same four beats, numbered and ruled into cells. They were an
          inline run of words with dashes between them, which asked the reader
          to take them as a sequence on the strength of three em-dashes.
          Numbered cells say it outright — and a foot to the frame is what
          stops the hero dissolving into the ribbon below it.

          Two by two on a phone: four cells across a 390px screen leaves each
          about 90px, which is narrower than "Découvrez" wants to be. */}
      <div
        style={step(3)}
        className="relative border-t border-[rgba(244,240,233,.14)] bg-[rgba(6,5,5,.82)] backdrop-blur-md"
      >
        <ol className="w-full max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4">
          {BEATS.map((beat, i) => (
            <li
              key={beat}
              className={`py-4 md:py-5 md:pr-6 flex flex-col gap-2 border-[rgba(244,240,233,.14)] ${
                i % 2 === 1 ? "pl-5 border-l md:pl-6" : "md:pl-6 md:border-l"
              } ${i < 2 ? "border-b md:border-b-0" : ""} ${
                i === 0 ? "md:pl-0 md:border-l-0" : ""
              }`}
            >
              <span className="text-[10px] tracking-[0.22em] text-brass tabular-nums leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[14px] md:text-[15px] text-ink leading-none">
                {beat}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
