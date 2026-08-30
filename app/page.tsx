import { VR_SHELVES } from "@/app/_lib/vr-data";
import { BRANDED_STORES, MATTERPORT_SPACES } from "@/app/_lib/constants";
import { embedUrl } from "@/app/_lib/spaces";
import { Hero } from "@/app/_components/Hero";
import { Marquee } from "@/app/_components/Marquee";
import { Reveal } from "@/app/_components/Reveal";
import { MallVisit } from "@/app/_components/MallVisit";
import { StoreDirectory } from "@/app/_components/StoreDirectory";
import { VrRow } from "@/app/_components/VrRow";
import { SectionTitle } from "@/app/_components/SectionTitle";

/**
 * The mall's two levels, named for what is in them.
 *
 * The scans are one per floor, but "rez-de-chaussée" and "premier étage" tell
 * a visitor where to stand, not what they will find — so the switch is
 * labelled by what each level is. LEVEL_LABELS still carries the floors for
 * the /visite route, where the level is the point.
 *
 * "Food Court" is left in English on purpose. It is the term the thing is
 * signed with — a hall of counters around shared seating — and it is what
 * Moroccan malls put on the wall. French has an official equivalent, "aire de
 * restauration", coined for exactly this and used in Canadian signage; it is
 * not what anyone says here. "Espace Restauration" was neither: a literal
 * assembly that reads as a canteen rather than the thing it names.
 *
 * Order is deliberate too. The first entry is the one that loads.
 *
 * Built here, in a server component, so that `spaces.ts` — which knows the
 * scan host and the allowlist — is never reachable from the client bundle.
 * Only the finished addresses cross into MallVisit.
 */
const MALL_LEVELS = [
  {
    id: MATTERPORT_SPACES.N1,
    label: "Food Court",
    src: embedUrl(MATTERPORT_SPACES.N1),
    icon: "restauration" as const,
  },
  {
    id: MATTERPORT_SPACES.N0,
    label: "Espace Shopping",
    src: embedUrl(MATTERPORT_SPACES.N0),
    icon: "shopping" as const,
  },
];

export default function HomePage() {
  return (
    <div>
      <Hero />

      {/* The roster as a moving ribbon, straight off the bottom of the hero. */}
      <Marquee stores={BRANDED_STORES} />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-20 md:pt-[120px] flex flex-col gap-24 md:gap-[132px]">
        {/* ── The mall itself, in 3D ──
            One frame with a switch, in the slot the counter row used to sit
            in. The two mall scans were only reachable by leaving the page
            before this — from a shop's deep link, or from the hero button. */}
        <section id="visite-mall" className="flex flex-col gap-10 md:gap-14 scroll-mt-28">
          <Reveal>
            <SectionTitle eyebrow="Visite 3D">
              Le mall, niveau par niveau
            </SectionTitle>
          </Reveal>

          <Reveal delay={80}>
            <MallVisit levels={MALL_LEVELS} />
          </Reveal>
        </section>

        {/* ── Directory ──
            The same filtered grid the directory page renders. It used to be a
            flat list of all fifteen behind a dead "Tout 15" pill and a link
            reading "Filtrer par catégorie" that only led somewhere else to do
            the filtering. Now the landing page filters in place, and "Tout
            voir" is the pill that leads to the full directory. */}
        <section className="flex flex-col gap-10 md:gap-14">
          {/* Opens on every shop, and no allHref: with the grid already
              showing everything, "Tout voir" has to be the pill that clears a
              filter, not a link off the page. As a link it was a one-way door
              — narrow to a category and there was no way back to all of them.
              The full directory is still a click away in the header. */}
          <StoreDirectory title="Les boutiques du mall" openOnAll />
        </section>

        {/* ── Virtual visits: the MVR World portfolio ── */}
        <section
          id="visites"
          className="flex flex-col gap-10 md:gap-14 scroll-mt-28"
        >
          <Reveal>
            <SectionTitle eyebrow="MVR World">
              Les visites virtuelles
            </SectionTitle>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[17px] leading-[1.7] text-ink-2 max-w-[620px] text-pretty -mt-1">
              Hôtels, riads, expositions, showrooms et patrimoine :
              d&apos;autres espaces scannés par MVR World. Chacun s&apos;ouvre
              ici même, en visite plein écran — ces espaces ne font pas partie
              de l&rsquo;Arribat Center.
            </p>
          </Reveal>

          {/* One row per category: a feature panel and the rest as tiles. Each
              row fills exactly, whether the category holds two spaces or
              four — see VrRow for the span arithmetic. */}
          <div className="flex flex-col gap-16 md:gap-24">
            {VR_SHELVES.map((shelf, i) => (
              <Reveal key={shelf.category} delay={i * 60}>
                <VrRow
                  category={shelf.category}
                  listings={shelf.listings}
                  order={i + 1}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Footer ──
            The lockup, then how to reach MVR World. Both lines are live: an
            address you can only read is an address you have to retype, and on
            a phone the number should dial. The standfirst that used to sit
            here gave the mall’s address and opening hours, which is the one
            thing this footer was never asked for. */}
        <footer className="flex flex-wrap items-center justify-between gap-6 pt-14 pb-20 border-t border-line">
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl leading-none text-ink tracking-[0.04em]">
              MVR Shop
            </span>
            <span className="text-[10.5px] uppercase tracking-[0.3em] text-ink-3 leading-none">
              by MVR World
            </span>
          </div>

          <div className="flex flex-col gap-2 text-[13px] text-ink-3 leading-none">
            <a
              href="mailto:moroccanvr@gmail.com"
              className="hover:text-brass transition-colors"
            >
              moroccanvr@gmail.com
            </a>
            {/* The href is dialable digits; the label is the readable
                grouping. A tel: with spaces in it is not guaranteed to. */}
            <a
              href="tel:+212619350497"
              className="hover:text-brass transition-colors tabular-nums"
            >
              +212 619 350 497
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
