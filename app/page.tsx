import Link from "next/link";
import { VR_CARDS, VR_SHELVES } from "@/app/_lib/vr-data";
import {
  BRANDED_STORES,
  TOTAL_LEVELS,
  TOTAL_PHOTOS,
  TOTAL_STORES,
} from "@/app/_lib/constants";
import { Hero } from "@/app/_components/Hero";
import { Marquee } from "@/app/_components/Marquee";
import { StatBand } from "@/app/_components/StatBand";
import { Reveal } from "@/app/_components/Reveal";
import { StoreDirectory } from "@/app/_components/StoreDirectory";
import { VrShelf } from "@/app/_components/VrShelf";
import { SectionTitle } from "@/app/_components/SectionTitle";

export default function HomePage() {
  return (
    <div>
      <Hero />

      {/* The roster as a moving ribbon, straight off the bottom of the hero. */}
      <Marquee stores={BRANDED_STORES} />

      <div className="max-w-[1440px] mx-auto px-5 md:px-[34px] pt-14 md:pt-[76px] flex flex-col gap-16 md:gap-[86px]">
        {/* ── The count ── */}
        <Reveal>
          <StatBand
            stats={[
              { value: TOTAL_STORES, label: "Enseignes & espaces" },
              { value: TOTAL_LEVELS, label: "Niveaux scannés" },
              { value: TOTAL_PHOTOS, label: "Photographies" },
              { value: VR_CARDS.length, label: "Visites virtuelles" },
            ]}
          />
        </Reveal>

        {/* ── Directory ──
            The same filtered grid the directory page renders. It used to be a
            flat list of all fifteen behind a dead "Tout 15" pill and a link
            reading "Filtrer par catégorie" that only led somewhere else to do
            the filtering. Now the landing page filters in place, and "Tout
            voir" is the pill that leads to the full directory. */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
          <StoreDirectory title="Les boutiques du mall" allHref="/stores" />
        </section>

        {/* ── Virtual visits: the MVR World portfolio ── */}
        <section
          id="visites"
          className="flex flex-col gap-6 md:gap-[26px] scroll-mt-24"
        >
          <Reveal>
            <SectionTitle eyebrow="MVR World">
              Les visites virtuelles
            </SectionTitle>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[12.5px] leading-[1.7] text-ink-2 max-w-[620px] text-pretty -mt-1">
              Hôtels, riads, expositions, showrooms et patrimoine :
              d&apos;autres espaces scannés par MVR World. Chacun s&apos;ouvre
              ici même, en visite plein écran — ces espaces ne font pas partie
              de l&rsquo;Arribat Center.
            </p>
          </Reveal>

          {/* One slider per category rather than one grid of thirteen. The
              shelves arrive in the order vr-data groups them, each staggered
              behind the one above so the section unfolds on scroll. */}
          <div className="flex flex-col gap-9 md:gap-11">
            {VR_SHELVES.map((shelf, i) => (
              <Reveal key={shelf.category} delay={i * 60}>
                <VrShelf
                  category={shelf.category}
                  listings={shelf.listings}
                  order={i + 1}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="flex flex-wrap items-center justify-between gap-6 pt-8 pb-12 border-t border-line">
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl leading-none text-ink tracking-[0.04em]">
              MVR Shop
            </span>
            <span className="text-[11px] text-ink-3 leading-none">
              Arribat Center · Rabat — ouvert tous les jours 10:00 — 22:00
            </span>
          </div>
          <nav className="flex gap-6 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-3">
            <Link href="/stores" className="hover:text-brass transition-colors">
              Boutiques
            </Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}
