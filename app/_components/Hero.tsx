"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_PHOTO } from "@/app/_lib/constants";

/**
 * The atrium.
 *
 * Six layers, back to front: the image on a 32s Ken Burns push, two drifting
 * brass auroras, slow light shafts, film grain, a spotlight that tracks the
 * pointer, and the type. Only the last one carries information; the rest is
 * there to make the page feel like a room instead of a list.
 *
 * Everything between the image and the type is deliberately faint. The five
 * effects were dialled in over a flat daylit photograph that needed help; the
 * image here arrives with its own colour and its own light, so the stack's
 * job is now to seat the type and otherwise stay out of the way.
 *
 * A client component for two reasons: the pointer spotlight, and the entrance
 * stagger, which is driven from state rather than a CSS delay so the copy is
 * never invisible if hydration is slow — it starts hidden only *after* React
 * takes over.
 */
export function Hero() {
  const frame = useRef<HTMLElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  // One frame after mount, so the transition has a "from" to animate out of.
  useEffect(() => {
    const id = requestAnimationFrame(() => setLit(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // The spotlight reads --mx/--my off this element. Written straight to the
  // style rather than through state: this fires on every pointer move, and a
  // re-render per move would be the one janky thing on the page.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    // Fine pointers only. On touch the vars are never written and the
    // spotlight keeps its centred default, which is the intended still.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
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
    <section
      ref={frame}
      className="grain relative min-h-[88vh] md:min-h-[720px] overflow-hidden"
    >
      {/* ── 1. The photograph ── */}
      <div ref={plate} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 ken-burns">
        <Image
          src={HERO_PHOTO}
          alt="Un visiteur casqué en réalité virtuelle, main tendue vers un motif lumineux, devant une porte marocaine en zellige ouverte sur une ville au crépuscule"
          fill
          preload
          className="object-cover object-[50%_38%]"
          sizes="100vw"
        />
        </div>
      </div>

      {/* ── 2-5. Light and texture ──
          Tuned light, and re-tuned for the image underneath it. The values
          here were set against a bright daylit atrium, where the job was to
          take the glare off. This frame is the opposite: it arrives already
          dark, and its blues and zellige reds are the reason it was chosen,
          so every scrim that was doing useful work on the photograph was
          just draining colour out of this one. The flat scrim is now a
          whisper — legibility is left to the two gradients that sit under
          the type, and everywhere else the picture is allowed to be the
          picture. */}
      <div className="absolute inset-0 bg-[rgba(6,5,5,.08)]" />
      <div className="aurora" />
      <div className="shafts" />
      <div className="spotlight" />

      {/* Copy ground. Over the moving light, not under it — that is the whole
          point: the shafts and the spotlight drift across the frame, and
          without this the headline's contrast changes as they pass. Left-side
          only, because the type is left-aligned and the right half of the
          atrium should stay bright. */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(100deg,rgba(6,5,5,.62)_0%,rgba(6,5,5,.44)_26%,rgba(6,5,5,.16)_52%,transparent_72%)]" />

      {/* Vignette — pulls the eye to the middle without dimming the frame. */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(120%_95%_at_50%_34%,transparent_50%,rgba(6,5,5,.32))]" />

      {/* The foot. Still the layer that makes the type readable, but it was
          opaque black at the bottom edge — it ate the lit floor pattern
          entirely. Shallower and lighter: enough shadow to sit type on, not
          enough to erase what is under it. */}
      <div className="absolute inset-x-0 bottom-0 h-[56%] pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.74)] via-[rgba(6,5,5,.32)] to-transparent" />

      {/* ── 6. Type ── */}
      <div
        ref={copy}
        className="hero-type relative max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col justify-end pt-20 md:pt-24 pb-16 md:pb-24"
      >
        {/* ── The headline ──
            Three lines, each rising out of its own clipping box rather than
            fading in as one block. The words arrive from behind an edge, which
            reads as physical instead of as a transition — and it is the single
            move that makes a hero feel authored. `lit` gates it so the
            animation starts when React takes over, never before. */}
        <h1 className="font-display text-ink text-[56px] leading-[.94] sm:text-[62px] md:text-[88px] lg:text-[104px] tracking-[-.015em] max-w-[15ch] drop-shadow-[0_2px_30px_rgba(6,5,5,.6)]">
          {/* Two slots, one phrase: "B Clic Hanta Fl Boutique" is 24
              characters and the measure is 15ch, so as a single entry it would
              wrap *inside* one .line-clip — and that box is overflow:hidden,
              which would shear the second visual line and rise both as one
              block. Split at the natural break, it keeps a line per box. */}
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

        {/* Four beats, not a sentence — so the words carry and the rules
            between them do not. The separators inherit `.on-photo`s colour and
            shadow at 45%: a fixed dim ink would be the same mistake the eyebrow
            made, invisible on the sunlit half of the atrium. They are decorative
            punctuation, so they are hidden from the a11y tree and the words are
            read as the list they are. */}
        <p
          style={step(2)}
          className="mt-7 md:mt-8 text-[19px] leading-[1.6] tracking-[0.02em] on-photo max-w-[44ch] text-pretty"
        >
          {["Explorez", "Découvrez", "Répondez", "Gagnez"].map((word, i) => (
            <span key={word}>
              {i > 0 && (
                <span aria-hidden className="mx-2 opacity-45">
                  —
                </span>
              )}
              {word}
            </span>
          ))}
        </p>

        <div style={step(3)} className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#visites" className="btn btn-ghost">
            Les visites virtuelles
          </a>
        </div>

        <div style={step(4)} className="hidden md:flex justify-center mt-10">
          <span className="cue" aria-hidden />
        </div>
      </div>
    </section>
  );
}
