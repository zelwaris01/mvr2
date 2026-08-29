"use client";

import { useId, useState } from "react";

/**
 * The mall's own scan, framed on the home page with a toggle between levels.
 *
 * Two spaces, one frame. Arribat Center is not one multi-storey model — each
 * level is a separate scan with its own sweeps — so switching levels means
 * loading a different space, not moving inside one.
 *
 * Only the active level is mounted. Rendering both and hiding one with CSS
 * would be simpler and much worse: each is a WebGL player that would run,
 * stream and hold memory whether or not anyone can see it. The `key` on the
 * iframe is what enforces it — React tears the old element down and builds a
 * new one, rather than pointing the same frame at a new address, which some
 * browsers record as a history entry and would leave the back button walking
 * through level switches.
 *
 * The addresses arrive as props. This component never learns how they are
 * built: `spaces.ts` holds the scan host and the allowlist, and importing it
 * here would make the bundler ship both to the browser — the exact thing
 * routing the visits through this app was meant to stop.
 */
export type MallLevel = {
  /** Matterport space id — used only as a React key and a DOM id. */
  id: string;
  /** What the visitor calls this level. Not its floor number. */
  label: string;
  /** The prepared embed address, already checked and stripped of branding. */
  src: string;
};

export function MallVisit({ levels }: { levels: MallLevel[] }) {
  const [activeId, setActiveId] = useState(levels[0]?.id);
  const groupId = useId();

  const active = levels.find((l) => l.id === activeId) ?? levels[0];
  if (!active) return null;

  return (
    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
      {/* ── The switch ──
          A tablist, not a row of buttons: it selects which of two panels is
          showing, and a screen reader should be told that rather than left to
          infer it. Side rail on desktop, a pair of pills above the frame on a
          phone, where a vertical rail would eat the width the player needs. */}
      <div
        role="tablist"
        aria-label="Niveaux du mall"
        aria-orientation="horizontal"
        className="flex md:flex-col gap-2 md:w-[210px] md:flex-shrink-0"
      >
        {levels.map((level) => {
          const selected = level.id === active.id;
          return (
            <button
              key={level.id}
              role="tab"
              id={`${groupId}-tab-${level.id}`}
              aria-selected={selected}
              aria-controls={`${groupId}-panel`}
              onClick={() => setActiveId(level.id)}
              className={`flex-1 md:flex-none text-left px-4 py-3 md:py-4 rounded-xl border text-[13px] md:text-[14px] font-medium tracking-wide transition-colors ${
                selected
                  ? "text-brass bg-brass-soft border-brass-line"
                  : "text-ink-2 bg-surface-2 border-line hover:text-ink hover:border-line-strong"
              }`}
            >
              {level.label}
            </button>
          );
        })}
      </div>

      {/* ── The visit ──
          `allow-scripts` and `allow-same-origin` are what a WebGL player
          needs; `allow-popups` is deliberately absent so the frame cannot open
          a tab of its own, the same rule the /visite route follows.

          Lazy, because this sits below the fold and a Matterport player is not
          a picture — it is an application, and it should not start streaming
          before anyone has scrolled to it. */}
      <div
        role="tabpanel"
        id={`${groupId}-panel`}
        aria-labelledby={`${groupId}-tab-${active.id}`}
        className="flex-1 min-w-0 rounded-xl overflow-hidden border border-line bg-surface-1"
      >
        <iframe
          key={active.id}
          src={active.src}
          title={active.label}
          allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
          sandbox="allow-scripts allow-same-origin allow-forms"
          loading="lazy"
          className="block w-full h-[52vh] min-h-[340px] md:h-[560px] border-0"
        />
      </div>
    </div>
  );
}
