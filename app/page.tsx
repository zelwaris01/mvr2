import Link from "next/link";
import Image from "next/image";
import { STORES } from "@/app/_lib/stores-data";
import { VR_LISTINGS } from "@/app/_lib/vr-data";
import { LEVEL_LABELS, MATTERPORT_URL, TOTAL_STORES } from "@/app/_lib/constants";
import { StoreCard } from "@/app/_components/StoreCard";
import { VrCard } from "@/app/_components/VrCard";
import { SectionTitle } from "@/app/_components/SectionTitle";

/**
 * Six shopfronts pulled across the mall — the editorial rail.
 *
 * The lead photo of each pin that carries one. Shops whose pin has no
 * attachment (the carousel, Summer Market) drop out rather than render an
 * empty plate.
 */
const TRENDING = STORES.filter((store) => store.gallery.length > 0)
  .slice(0, 6)
  .map((store) => ({ store, image: store.gallery[0] }));

const DESTINATIONS = [
  {
    href: "/tour",
    eyebrow: "Rez-de-chaussée & 1er étage",
    name: "La visite 360°",
    meta: "Parcourez le mall pièce par pièce",
  },
  {
    href: "/stores",
    eyebrow: `${TOTAL_STORES} boutiques`,
    name: "Le répertoire",
    meta: "Les enseignes des deux niveaux, par catégorie",
  },
];

export default function HomePage() {
  return (
    <div className="animate-fade-up">
      {/* ════════════════════════════════════════
          HERO — the atrium
          ════════════════════════════════════════ */}
      <section className="on-dark relative h-[calc(100vh-4rem)] min-h-[560px] md:min-h-[680px] overflow-hidden">
        <iframe
          src={MATTERPORT_URL}
          width="100%"
          height="100%"
          frameBorder={0}
          allow="fullscreen; xr-spatial-tracking"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
          title="Visite virtuelle du mall"
        />

        {/* Scrims — always dark, they sit over live imagery in both themes */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(90%_60%_at_50%_40%,rgba(176,141,87,.16),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-32 pointer-events-none bg-gradient-to-b from-black/70 to-transparent" />

        {/* ── Bottom: title, actions, brand rail ── */}
        <div className="absolute inset-x-0 bottom-0 pt-16 pb-7 px-5 md:px-[34px] flex flex-col gap-5 pointer-events-none bg-gradient-to-t from-[rgba(6,5,5,.94)] via-[rgba(6,5,5,.7)] to-transparent">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Anfa Place · Casablanca</span>
              <h1 className="font-display text-ink text-[34px] md:text-[46px] leading-[1.02] max-w-xl">
                Explorez le mall
                <br />
                comme si vous y étiez
              </h1>
            </div>
            <div className="flex gap-2.5 pointer-events-auto">
              <Link href="/tour" className="btn btn-fill">
                Entrer dans la visite
              </Link>
              <Link href="/stores" className="btn btn-ghost">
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
            eyebrow="Anfa Place · Rez-de-chaussée & 1er étage"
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

        {/* ── Trending ── */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
          <SectionTitle
            eyebrow="Relevé dans le modèle"
            action={
              <Link
                href="/stores"
                className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-3 hover:text-brass transition-colors"
              >
                Parcourir les {STORES.reduce((n, s) => n + s.gallery.length, 0)}{" "}
                photos →
              </Link>
            }
          >
            Les enseignes du mall
          </SectionTitle>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {TRENDING.map(({ store, image }, i) => (
              <Link
                key={store.slug}
                href={`/stores/${store.slug}`}
                className="group flex flex-col gap-3"
              >
                <div className="plate relative aspect-[4/5] rounded-xl border border-line group-hover:border-brass-line transition-colors">
                  <Image
                    src={image}
                    alt={store.name}
                    fill
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                  <div className="brass-glow" />
                  <span className="absolute left-2.5 top-2.5 tag">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-x-2.5 bottom-2.5 py-1.5 px-2.5 rounded-full glass text-[10px] font-medium text-ink-2 text-center truncate">
                    {store.name}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12.5px] font-semibold text-ink leading-[1.25]">
                    {store.name}
                  </span>
                  <span className="text-[11.5px] text-ink-3 leading-none">
                    {store.category} · {LEVEL_LABELS[store.level]}
                  </span>
                </div>
              </Link>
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
            un nouvel onglet — ils ne font pas partie d&apos;Anfa Place.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {VR_LISTINGS.map((listing, i) => (
              <VrCard key={listing.slug} listing={listing} index={i} />
            ))}
          </div>
        </section>

        {/* ── Continue ── */}
        <section className="flex flex-col gap-6 md:gap-[26px]">
          <SectionTitle eyebrow="Continuer votre visite">
            Ailleurs dans le mall
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
            {DESTINATIONS.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="group relative h-[200px] rounded-[14px] overflow-hidden border border-line hover:border-brass-line bg-[linear-gradient(160deg,var(--surface-2),var(--bg))] transition-colors"
              >
                <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_40%_30%,var(--glow),transparent_70%)]" />
                <div className="absolute left-[22px] bottom-5 flex flex-col gap-2">
                  <span className="eyebrow">{d.eyebrow}</span>
                  <span className="font-display text-[26px] leading-none text-ink">
                    {d.name}
                  </span>
                  <span className="text-[11px] text-ink-3 leading-none">{d.meta}</span>
                </div>
                <div className="absolute right-5 top-5 w-[34px] h-[34px] rounded-full border border-line-strong grid place-items-center text-[13px] text-ink group-hover:border-brass group-hover:text-brass transition-colors">
                  →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="flex flex-wrap items-center justify-between gap-6 pt-8 pb-12 border-t border-line">
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl leading-none text-ink tracking-[0.04em]">
              Meridian
            </span>
            <span className="text-[11px] text-ink-3 leading-none">
              Anfa Place · Casablanca — ouvert tous les jours 10:00 — 22:00
            </span>
          </div>
          <nav className="flex gap-6 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-3">
            <Link href="/tour" className="hover:text-brass transition-colors">
              Visite
            </Link>
            <Link href="/stores" className="hover:text-brass transition-colors">
              Boutiques
            </Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}
