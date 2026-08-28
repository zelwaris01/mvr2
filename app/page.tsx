import Link from "next/link";
import { STORES } from "@/app/_lib/stores-data";
import { VR_CARDS } from "@/app/_lib/vr-data";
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
import { StoreCard } from "@/app/_components/StoreCard";
import { VrCard } from "@/app/_components/VrCard";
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

        {/* ── Directory ── */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
          <Reveal>
            <SectionTitle
              eyebrow="Arribat Center · Rez-de-chaussée & 1er étage"
              action={
                <div className="flex gap-1.5">
                  <span className="pill pill-on">Tout {TOTAL_STORES}</span>
                  <Link href="/stores" className="pill pill-off">
                    Filtrer par catégorie
                  </Link>
                </div>
              }
            >
              Les boutiques du mall
            </SectionTitle>
          </Reveal>

          {/* Three up, matching /stores: the cards are 4:3 photographs now
              and a quarter of 1440px is too small for one to carry a name. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            {STORES.map((store, i) => (
              // The stagger walks across the row and resets, so a four-up row
              // arrives as a sweep rather than three cards at once. Taken mod 3
              // so a fifteenth card never waits 15 × 70ms for its turn.
              <Reveal key={store.slug} delay={(i % 3) * 70} className="h-full">
                <StoreCard store={store} />
              </Reveal>
            ))}
          </div>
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {VR_CARDS.map((listing, i) => (
              <Reveal key={listing.slug} delay={(i % 4) * 70} className="h-full">
                <VrCard listing={listing} index={i} />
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
