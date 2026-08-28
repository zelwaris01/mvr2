"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HERO_PHOTO } from "@/app/_lib/constants";

/**
 * The atrium.
 *
 * Six layers, back to front: the photograph on a 32s Ken Burns push, two
 * drifting brass auroras standing in for a warm light source the flat frame
 * does not have, slow light shafts, film grain, a spotlight that tracks the
 * pointer, and the type. Only the last one carries information; the rest is
 * there to make the page feel like a room instead of a list.
 *
 * A client component for two reasons: the pointer spotlight, and the entrance
 * stagger, which is driven from state rather than a CSS delay so the copy is
 * never invisible if hydration is slow — it starts hidden only *after* React
 * takes over.
 */
export function Hero() {
  const frame = useRef<HTMLElement>(null);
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

  // Entrance stagger. Each line waits on the one above it.
  const step = (i: number) =>
    ({
      opacity: lit ? 1 : 0,
      transform: lit ? "none" : "translateY(22px)",
      transition: `opacity .85s cubic-bezier(.22,.61,.36,1) ${140 + i * 130}ms,
                   transform .85s cubic-bezier(.22,.61,.36,1) ${140 + i * 130}ms`,
    }) as React.CSSProperties;

  return (
    <section
      ref={frame}
      className="on-dark grain relative h-[88vh] min-h-[560px] md:min-h-[680px] max-h-[900px] overflow-hidden"
    >
      {/* ── 1. The photograph ── */}
      <div className="absolute inset-0 ken-burns">
        <Image
          src={HERO_PHOTO}
          alt="L'atrium de l'Arribat Center : ses deux niveaux, sa pergola et ses palmiers"
          fill
          preload
          className="object-cover object-[50%_38%]"
          sizes="100vw"
        />
      </div>

      {/* ── 2-5. Light and texture ──
          Tuned light. These values were first set against a dim shopfront
          crop and were far too heavy once the real photograph arrived: the
          atrium is a bright daylit frame, and burying it defeats the point of
          having it. The flat scrim only takes the edge off; the work of
          making the type readable is left to the bottom gradient, which is
          where the type actually sits. */}
      <div className="absolute inset-0 bg-[rgba(6,5,5,.26)]" />
      <div className="aurora" />
      <div className="shafts" />
      <div className="spotlight" />

      {/* Vignette — pulls the eye to the middle without dimming the frame. */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(120%_95%_at_50%_34%,transparent_44%,rgba(6,5,5,.6))]" />
      <div className="absolute inset-x-0 bottom-0 h-[66%] pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.97)] via-[rgba(6,5,5,.66)] to-transparent" />

      {/* ── 6. Type ── */}
      <div className="relative h-full max-w-[1440px] mx-auto px-5 md:px-[34px] flex flex-col justify-end pb-12 md:pb-16">
        <div style={step(0)} className="flex items-center gap-3.5 mb-5">
          <span className="h-px w-9 bg-brass-line" />
          <span className="eyebrow">Arribat Center · Rabat</span>
        </div>

        <h1
          style={step(1)}
          className="font-display text-ink text-[46px] leading-[.94] sm:text-[62px] md:text-[88px] lg:text-[104px] tracking-[-.015em] max-w-[15ch]"
        >
          Explorez le mall
          <br />
          <em className="italic text-shimmer">boutique par boutique</em>
        </h1>

        <p
          style={step(2)}
          className="mt-6 md:mt-7 text-[13.5px] md:text-[15px] leading-[1.65] text-ink-2 max-w-[46ch] text-pretty"
        >
          Deux niveaux scannés en 3D, chaque enseigne relevée sur son propre
          repère. Ouvrez une boutique pour voir sa vitrine telle qu&apos;elle est.
        </p>

        <div style={step(3)} className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/stores" className="btn btn-fill">
            Voir les boutiques
          </Link>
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
