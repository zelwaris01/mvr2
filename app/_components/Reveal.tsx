"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Paints its children in when they first scroll into view.
 *
 * The element is laid out normally from the start and only its opacity and
 * transform are animated, so revealing costs no reflow and nothing below it
 * jumps. The content is in the markup either way — this hides nothing from a
 * crawler and nothing from a reader with motion turned off, where the CSS
 * drops the transition entirely.
 *
 * It fires once and then disconnects: a directory is read top to bottom, and
 * re-animating a card because the reader scrolled back up is noise.
 *
 * Always a plain div. It was briefly polymorphic over div/section/li, which
 * bought nothing — every caller wraps its own semantic element — and cost a
 * ref cast, because a single ref cannot satisfy the intersection of three
 * element types.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  /** Stagger in ms, handed to CSS as --d. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      // Fire a little before the edge so the motion finishes as the element
      // arrives, rather than starting once the reader is already looking at it.
      // Anything already on screen at mount matches immediately, so the
      // hero's neighbours never wait for a scroll that may not come.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
