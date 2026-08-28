import Link from "next/link";
import Image from "next/image";
import { STORES } from "@/app/_lib/stores-data";
import { VR_LISTINGS } from "@/app/_lib/vr-data";
import { LEVEL_LABELS, TOTAL_STORES } from "@/app/_lib/constants";
import { StoreCard } from "@/app/_components/StoreCard";
import { VrCard } from "@/app/_components/VrCard";
import { SectionTitle } from "@/app/_components/SectionTitle";

export default function HomePage() {
  return (
    <div className="animate-fade-up">
      {/* ════════════════════════════════════════
          HERO — the atrium
          ════════════════════════════════════════ */}
      <section className="on-dark relative h-[68vh] min-h-[520px] md:min-h-[600px] max-h-[760px] overflow-hidden">
        {/* The FACES shopfront — the only photograph in the library that is
            the mall itself rather than a logo or a campaign banner. */}
        <Image
          src="/shops/faces/01.jpg"
          alt="Une devanture de l’Arribat Center"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Scrims — always dark, they sit over the photograph in both themes */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(90%_60%_at_50%_40%,rgba(176,141,87,.16),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-32 pointer-events-none bg-gradient-to-b from-black/70 to-transparent" />

        {/* ── Bottom: title, actions, brand rail ── */}
        <div className="absolute inset-x-0 bottom-0 pt-16 pb-7 px-5 md:px-[34px] flex flex-col gap-5 pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.94)] via-[rgba(6,5,5,.7)] to-transparent">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Arribat Center · Casablanca</span>
              <h1 className="font-display text-ink text-[34px] md:text-[46px] leading-[1.02] max-w-xl">
                Explorez le mall
                <br />
                boutique par boutique
              </h1>
            </div>
            <div className="flex gap-2.5 pointer-events-auto">
              <Link href="/stores" className="btn btn-fill">
                Voir les boutiques
              </Link>
            </div>
          </div>

          {/* Brand rail */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="flex gap-3 flex-1 overflow-x-auto hide-scrollbar rail-mask pb-0.5">
              {STORES.map((store) => (
                <Link
                  key={store.slug}
                  href={`/stores/${store.slug}`}
                  className="min-w-[168px] flex items-center gap-2.5 p-2.5 rounded-[10px] bg-card border border-line hover:border-brass-line transition-colors"
                >
                  <div className="relative w-[38px] h-[38px] rounded-md overflow-hidden bg-surface-2 flex-shrink-0">
                    {store.gallery[0] && (
                      <Image
                        src={store.gallery[0]}
                        alt={store.name}
                        fill
                        className="object-cover"
                        sizes="38px"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[12px] font-semibold text-ink leading-none truncate">
                      {store.name}
                    </span>
                    <span className="text-[10px] text-ink-3 leading-none">
                      {LEVEL_LABELS[store.level]}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/stores"
              aria-label="Toutes les boutiques"
              className="hidden sm:grid w-9 h-9 rounded-full border border-line-strong place-items-center text-ink text-[13px] hover:border-brass hover:text-brass transition-colors flex-shrink-0"
            >
              →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          BODY
          ════════════════════════════════════════ */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-[34px] pt-14 md:pt-[76px] flex flex-col gap-16 md:gap-[86px]">
        {/* ── Directory ── */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {STORES.map((store) => (
              <StoreCard key={store.slug} store={store} />
            ))}
          </div>
        </section>

        {/* ── Virtual visits: the MVR World portfolio ── */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
          <SectionTitle
            eyebrow={`MVR World · ${VR_LISTINGS.length} espaces`}
            action={
              <a
                href="https://nafiejalal.wixsite.com/foodandbooking"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-3 hover:text-brass transition-colors"
              >
                Voir le portfolio complet →
              </a>
            }
          >
            Les visites virtuelles
          </SectionTitle>

          <p className="text-[12.5px] leading-[1.7] text-ink-2 max-w-[620px] text-pretty -mt-1">
            Hôtels, restaurants, expositions, showrooms et patrimoine : d&apos;autres
            espaces scannés par MVR World. Chacun ouvre sa visite Matterport dans
            un nouvel onglet — ils ne font pas partie de l&rsquo;Arribat Center.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {VR_LISTINGS.map((listing, i) => (
              <VrCard key={listing.slug} listing={listing} index={i} />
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
              Arribat Center · Casablanca — ouvert tous les jours 10:00 — 22:00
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
