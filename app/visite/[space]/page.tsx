import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VR_LISTINGS } from "@/app/_lib/vr-data";
import { MATTERPORT_SPACES, LEVEL_LABELS } from "@/app/_lib/constants";
import { embedUrl, isKnownSpace } from "@/app/_lib/spaces";

type Props = {
  params: Promise<{ space: string }>;
  searchParams: Promise<{ ss?: string; sr?: string }>;
};

/**
 * One 3D visit, framed inside MVR Shop.
 *
 * The visits were outbound links and the destination's name travelled with
 * them — on hover, in the status bar, in the source, then in the address bar
 * of the new tab. Framing them here means the reader stays on this domain and
 * the player arrives already stripped of its own branding.
 *
 * The space id is validated against the fixed set in `spaces.ts` before
 * anything is rendered, so this route cannot be talked into framing an
 * arbitrary page, and an id that is not ours 404s rather than showing an
 * empty frame.
 */

/**
 * What this space is called, for the header and the tab title.
 *
 * `mall` marks the two levels of Arribat Center itself, as opposed to a
 * listing from the portfolio. The tab title needs it: the site is called MVR
 * Shop Arribat Center, so a mall level titled "Arribat Center" would name the
 * building twice once the layout template appends the suffix.
 */
function describe(space: string) {
  const listing = VR_LISTINGS.find((l) => l.spaceId === space);
  if (listing) {
    return { title: listing.title, subtitle: listing.subtitle, mall: false };
  }

  // Not in the portfolio, so it is one of the two mall levels.
  const level = (Object.keys(MATTERPORT_SPACES) as Array<
    keyof typeof MATTERPORT_SPACES
  >).find((k) => MATTERPORT_SPACES[k] === space);

  return level
    ? { title: "Arribat Center", subtitle: LEVEL_LABELS[level], mall: true }
    : { title: "Visite", subtitle: "", mall: false };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { space } = await params;
  if (!isKnownSpace(space)) return { title: "Visite introuvable" };

  const { title, subtitle, mall } = describe(space);
  return {
    // The root layout appends "— MVR Shop Arribat Center", so a level of the
    // mall names only the level.
    title: mall && subtitle ? subtitle : title,
    description: subtitle,
  };
}

/**
 * Prerender the portfolio and both mall levels. The sweep params on the two
 * deep links stay dynamic, which is fine — they only change the camera the
 * player opens on, not the shell around it.
 */
export function generateStaticParams() {
  return [
    ...VR_LISTINGS.map((l) => ({ space: l.spaceId })),
    ...Object.values(MATTERPORT_SPACES).map((space) => ({ space })),
  ];
}

export default async function VisitePage({ params, searchParams }: Props) {
  const { space } = await params;
  if (!isKnownSpace(space)) notFound();

  const { ss, sr } = await searchParams;
  const { title, subtitle } = describe(space);

  return (
    // Sized against the header the layout already puts above it, so the frame
    // fills what is left of the viewport instead of pushing a scrollbar.
    <div className="flex flex-col h-[calc(100dvh-4rem)]">
      {/* ── Chrome ── */}
      <div className="flex items-center justify-between gap-4 px-5 md:px-[34px] py-3.5 border-b border-line bg-bg">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="eyebrow truncate">{subtitle}</span>
          <h1 className="font-display text-ink text-[21px] md:text-[24px] leading-none truncate">
            {title}
          </h1>
        </div>
        <Link href="/" className="backlink flex-shrink-0">
          ← Retour
        </Link>
      </div>

      {/* ── The visit ──
          `allow-scripts` and `allow-same-origin` are what a WebGL player
          needs; `allow-popups` is deliberately absent so the frame cannot
          open a tab of its own and undo the point of this route. */}
      <iframe
        src={embedUrl(space, { ss, sr })}
        title={title}
        allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
        sandbox="allow-scripts allow-same-origin allow-forms"
        loading="eager"
        className="flex-1 w-full border-0 bg-surface-1"
      />
    </div>
  );
}
