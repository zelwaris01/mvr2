"use client";

import { useEffect, useRef } from "react";

/**
 * Tips its child towards the pointer, in 3D.
 *
 * The effect people mean when they say a card feels expensive. The card is not
 * a picture of an object, it behaves like one: the surface turns to face you,
 * and a highlight tracks across it as it turns.
 *
 * Two things make it work rather than feel like a gimmick:
 *
 *   · the angle is small — six degrees at the corner. Anything more and the
 *     text on the card starts to look distorted, which reads as broken rather
 *     than physical;
 *   · it eases back to flat on leave rather than snapping, because the snap is
 *     what makes cheap versions of this feel like a bug.
 *
 * Written straight to the element's style inside a rAF, never through state. A
 * pointermove fires dozens of times a second and a re-render per move is the
 * one thing guaranteed to make this stutter. Only `transform` is touched, so
 * the compositor does the work and layout is never consulted.
 *
 * Fine pointers only, and never under reduced motion: there is no hover on a
 * touch screen, so listening there would cost work for nothing.
 */
export function Tilt({
  children,
  className = "",
  /** Degrees at the corner. Six is the ceiling before type looks bent. */
  max = 6,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let rx = 0;
    let ry = 0;

    const paint = () => {
      raf = 0;
      el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // -1..1 from the centre on both axes.
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;

      // Y rotation follows horizontal travel, X follows vertical and is
      // inverted — pushing the pointer up should tip the top away.
      ry = px * max * 2;
      rx = -py * max * 2;

      // The highlight the child's ::after can read, as a percentage.
      el.style.setProperty("--tx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--ty", `${(py + 0.5) * 100}%`);

      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      rx = 0;
      ry = 0;
      // Eases home over --t-slow rather than snapping. Cleared on the next
      // enter so the tilt itself stays instant and responsive.
      el.style.transition = "transform var(--t-slow) var(--ease)";
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onEnter = () => {
      el.style.transition = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max]);

  return (
    <div ref={host} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
