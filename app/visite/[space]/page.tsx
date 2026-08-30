import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VR_LISTINGS } from "@/app/_lib/vr-data";
import { MATTERPORT_SPACES, LEVEL_LABELS } from "@/app/_lib/constants";
import { embedUrl, isKnownSpace } from "@/app/_lib/spaces";
import { VrFrame } from "@/app/_components/VrFrame";
import { T } from "@/app/_lib/i18n";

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

/** What this space is called, for the header and the tab title. */
function describe(space: string) {
  const listing = VR_LISTINGS.find((l) => l.spaceId === space);
  if (listing) {
    return { title: listing.title, subtitle: listing.subtitle };
  }

  // Not in the portfolio, so it is one of the two mall levels.
  const level = (Object.keys(MATTERPORT_SPACES) as Array<
    keyof typeof MATTERPORT_SPACES
  >).find((k) => MATTERPORT_SPACES[k] === space);

  // A mall level is named through the dictionary, so the chrome follows the
  // language toggle. A portfolio listing keeps the name its owner gave it.
  return level
    ? {
        title: "Le mall",
        subtitle: LEVEL_LABELS[level],
        titleKey: "visit.mall",
        subtitleKey: `level.${level}`,
      }
    : { title: "Visite", subtitle: "" };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { space } = await params;
  if (!isKnownSpace(space)) return { title: "Visite introuvable" };

  const { title, subtitle } = describe(space);
  return {
    // The root layout appends "— MVR Shop". Metadata is generated on the
    // server, before the language toggle exists, so it stays French.
    title,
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
  const { title, subtitle, titleKey, subtitleKey } = describe(space);

  return (
    // Sized against the header the layout already puts above it, so the frame
    // fills exactly what is left of the viewport.
    //
    // This subtracted a hardcoded 4rem while the header measured 75px, and
    // those 11px were the whole bug: the page could scroll inside a
    // full-screen visit, the player scrolled itself into view, the page came
    // back, and scroll-behavior: smooth turned every nudge into an animated
    // bounce that never settled.
    <div className="flex flex-col h-[calc(100dvh-var(--header-h))]">
      {/* ── Chrome ── */}
      <div className="flex items-center justify-between gap-4 px-5 md:px-[34px] py-3.5 border-b border-line bg-bg">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="eyebrow truncate">{subtitleKey ? <T k={subtitleKey} /> : subtitle}</span>
          <h1 className="font-display text-ink text-[21px] md:text-[24px] leading-none truncate">
            {titleKey ? <T k={titleKey} /> : title}
          </h1>
        </div>
        <Link href="/" className="backlink flex-shrink-0">
          <T k="visit.back" />
        </Link>
      </div>

      {/* ── The visit ──
          Through VrFrame, like every other embed: it carries the sandbox and
          the band that covers the player's own logo. Eager here — this route
          is the visit, so there is nothing to defer it behind. */}
      <VrFrame
        src={embedUrl(space, { ss, sr })}
        title={title}
        loading="eager"
        className="flex-1 w-full"
      />
    </div>
  );
}
