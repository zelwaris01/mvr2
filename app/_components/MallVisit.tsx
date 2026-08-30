"use client";

import { useId, useState } from "react";
import { VrFrame } from "@/app/_components/VrFrame";
import { useLocale } from "@/app/_lib/i18n";

/**
 * The mall's own scan, framed on the home page with a rail for changing level.
 *
 * Two spaces, one frame. Arribat Center is not one multi-storey model — each
 * level is a separate scan with its own sweeps — so switching levels means
 * loading a different space, not moving inside one. That is why this is a rail
 * of two destinations and not a control that moves a camera.
 *
 * The rail sits *on* the frame, down the left edge, the way the player's own
 * furniture does. It was a column beside the frame first, and that was wrong
 * twice over: it cost the scan 210px of width, and it read as a piece of the
 * page that happened to be near a viewer rather than a control belonging to
 * it. It collapses, because on a phone a rail and a scan cannot both have the
 * width, and because sometimes you just want to look at the room.
 *
 * Only the active level is mounted. Rendering both and hiding one with CSS
 * would be simpler and much worse: each is a WebGL player that would run,
 * stream and hold memory whether or not anyone can see it. The `key` on the
 * frame is what enforces it — React tears the old element down and builds a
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
  /** Dictionary key for what the visitor calls this level. */
  labelKey: string;
  /** The prepared embed address, already checked and stripped of branding. */
  src: string;
  /** Which mark to draw above the label. */
  icon: "shopping" | "restauration";
};

export function MallVisit({
  levels,
  initialId,
}: {
  levels: MallLevel[];
  /**
   * Which level loads first, when that is not the top of the rail.
   *
   * The rail reads top-down as the building stacks — Food Court above,
   * Espace Shopping below — but shopping is what should be open when the
   * page arrives. Order and default were the same thing while the first
   * entry won by default, and they are not the same thing.
   */
  initialId?: string;
}) {
  const [activeId, setActiveId] = useState(initialId ?? levels[0]?.id);
  const [railOpen, setRailOpen] = useState(true);
  const groupId = useId();
  const { t } = useLocale();

  const active = levels.find((l) => l.id === activeId) ?? levels[0];
  if (!active) return null;

  return (
    <VrFrame
      key={active.id}
      src={active.src}
      title={t(active.labelKey)}
      className="rounded-xl border border-line h-[56vh] min-h-[380px] md:h-[600px]"
      overlay={
        /* Down the left edge, clear of the player's mark in the top-left and
           of its controls along the bottom. `pointer-events-auto` throughout,
           because the mask this is drawn over turns them off for the band it
           covers and these are the one thing that has to stay clickable. */
        <div className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 pointer-events-auto">
          {railOpen ? (
            <div className="flex flex-col rounded-2xl border border-[rgba(244,240,233,.16)] bg-[rgba(6,5,5,.72)] backdrop-blur-xl overflow-hidden">
              <div
                role="tablist"
                aria-label={t("mall.rail")}
                aria-orientation="vertical"
                className="flex flex-col"
              >
                {levels.map((level) => {
                  const selected = level.id === active.id;
                  return (
                    <button
                      key={level.id}
                      role="tab"
                      id={`${groupId}-tab-${level.id}`}
                      aria-selected={selected}
                      onClick={() => setActiveId(level.id)}
                      className={`w-[86px] md:w-[96px] px-2 py-3.5 md:py-4 flex flex-col items-center gap-2 border-b border-[rgba(244,240,233,.1)] transition-colors ${
                        selected
                          ? "text-brass bg-[rgba(176,141,87,.16)]"
                          : "text-[rgba(244,240,233,.72)] hover:text-[#f4f0e9] hover:bg-[rgba(244,240,233,.07)]"
                      }`}
                    >
                      <LevelIcon name={level.icon} />
                      <span className="text-[9px] md:text-[9.5px] uppercase tracking-[0.12em] leading-[1.25] text-center text-balance">
                        {t(level.labelKey)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setRailOpen(false)}
                aria-label={t("mall.hide")}
                className="py-2.5 grid place-items-center text-[rgba(244,240,233,.55)] hover:text-[#f4f0e9] hover:bg-[rgba(244,240,233,.07)] transition-colors"
              >
                <Chevron direction="left" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setRailOpen(true)}
              aria-label={t("mall.show")}
              className="w-10 h-10 rounded-full grid place-items-center border border-[rgba(244,240,233,.16)] bg-[rgba(6,5,5,.72)] backdrop-blur-xl text-[rgba(244,240,233,.72)] hover:text-[#f4f0e9] transition-colors"
            >
              <Chevron direction="right" />
            </button>
          )}
        </div>
      }
    />
  );
}

/**
 * The level marks. Two of them, so they are drawn here rather than pulled
 * from a set — and drawn on `currentColor`, so the selected state is a colour
 * change on the button and nothing has to know about it here.
 */
function LevelIcon({ name }: { name: MallLevel["icon"] }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "restauration") {
    return (
      <svg {...common} aria-hidden>
        <path d="M5 3v6a2.5 2.5 0 0 0 5 0V3" />
        <path d="M7.5 11.5V21" />
        <path d="M18 3c-1.4 1.5-2.1 3.2-2.1 5.1 0 1.6.7 2.6 2.1 2.9V21" />
      </svg>
    );
  }

  return (
    <svg {...common} aria-hidden>
      <path d="M5.5 7.5h13L17.5 21h-11L5.5 7.5z" />
      <path d="M9 7.5v-1a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
