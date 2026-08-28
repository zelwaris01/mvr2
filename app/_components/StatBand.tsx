"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { value: number; label: string; suffix?: string };

/**
 * The four numbers, counted up once when the band scrolls into view.
 *
 * Every value is passed in derived from the data, never typed — the band is
 * the loudest claim the page makes about how much is here, so it must not be
 * able to drift from the roster.
 *
 * The count is driven off `requestAnimationFrame` against a wall-clock start
 * rather than a fixed per-frame increment, so it takes the same 1.1s on a
 * 120Hz panel as on a throttled tab.
 */
export function StatBand({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRun(true);
        io.disconnect();
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="strip grid-cols-2 md:grid-cols-4 border-line-strong"
    >
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-col gap-2">
          <span className="font-display text-brass text-[38px] md:text-[52px] leading-none tabular-nums">
            <Ticker to={s.value} run={run} delay={i * 90} />
            {s.suffix}
          </span>
          <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-3">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * One number, eased up to `to` over 1.1s once `run` flips.
 *
 * It starts *at* the answer, not at zero. Starting at zero rendered "0
 * Boutiques / 0 Photographies" into the server HTML, which is what a crawler
 * indexes and what a reader without JavaScript is left looking at — four
 * zeroes claiming the mall is empty. The figure is only zeroed once the
 * browser is demonstrably able to count it back up, one frame after mount, and
 * with reduced motion it is never zeroed at all.
 */
function Ticker({
  to,
  run,
  delay,
}: {
  to: number;
  run: boolean;
  delay: number;
}) {
  const [n, setN] = useState(to);
  const [armed, setArmed] = useState(false);

  // Hand the count over to JS: drop to zero and let the observer start it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raf = requestAnimationFrame(() => {
      setN(0);
      setArmed(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!run || !armed) return;

    let raf = 0;
    let start = 0;
    const DURATION = 1100;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start - delay) / DURATION);
      if (t > 0) {
        // easeOutCubic — fast off the mark, settles onto the final value.
        setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
      }
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, armed, to, delay]);

  return <>{n}</>;
}
