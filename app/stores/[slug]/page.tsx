"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { STORES } from "@/app/_lib/stores-data";
import { LEVEL_LABELS, MATTERPORT_SPACES } from "@/app/_lib/constants";
import { rewriteLink } from "@/app/_lib/visite";
import { productsFor } from "@/app/_lib/products-demo";
import { ProductCard } from "@/app/_components/ProductCard";
import { Tilt } from "@/app/_components/Tilt";

export default function StoreDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const store = STORES.find((s) => s.slug === slug);

  if (!store) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 py-32 text-center">
        <p className="font-display text-[32px] text-ink-2">Boutique introuvable</p>
        <Link href="/stores" className="btn btn-ghost mt-7">
          Retour au répertoire
        </Link>
      </div>
    );
  }

  const products = productsFor(store);

  const stats = [
    { value: String(store.gallery.length), label: "photos du modèle" },
    { value: store.category, label: "catégorie" },
    { value: String(store.links.length), label: "liens de la fiche" },
    { value: store.level, label: LEVEL_LABELS[store.level], accent: true },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-6 md:px-10 pt-12 md:pt-16 pb-24 md:pb-32 animate-fade-up">
      <Link href="/stores" className="backlink mb-6 md:mb-[26px]">
        ← Retour au répertoire
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-[34px] items-start">
        {/* ════ Main column ════ */}
        <div className="flex flex-col gap-12 md:gap-16">
          {/* ── Hero plate ── */}
          <div className="plate relative h-[240px] md:h-[290px] rounded-[14px] border border-line">
            {store.gallery[0] && (
              <Image
                src={store.gallery[0]}
                alt={store.name}
                fill
                className="object-cover opacity-45"
                sizes="100vw"
                preload
              />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(105deg,var(--bg)_10%,transparent_70%)]" />
            <div className="brass-glow" />

            <div className="absolute left-6 md:left-[34px] bottom-6 md:bottom-[30px] flex items-end gap-5">
              <div className="hidden sm:grid w-[82px] h-[82px] rounded-xl bg-fill place-items-center flex-shrink-0">
                <span className="font-display text-[40px] leading-none text-on-fill">
                  {store.name.charAt(0)}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="eyebrow">{store.category} · Arribat Center</span>
                <h1 className="font-display text-ink text-[40px] md:text-[56px] leading-none">
                  {store.name}
                </h1>
              </div>
            </div>
          </div>

          {/* ── Stat strip ── */}
          <div className="strip grid-cols-2 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <span
                  className={`font-display text-[32px] leading-none ${
                    stat.accent ? "text-brass" : "text-ink"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="text-[13px] text-ink-3 leading-none">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* ── The shelf ──
              Placeholder products. The eyebrow says so, and it says so because
              a price on a mall's own page is a commercial claim: nothing here
              was supplied or approved by the shop. See products-demo.ts. */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2.5">
                <span className="eyebrow eyebrow-muted">
                  Sélection · exemples
                </span>
                <h2 className="font-display text-[32px] leading-none text-ink">
                  La sélection
                </h2>
              </div>
              <span className="text-[13px] uppercase tracking-[0.1em] text-ink-3 text-right">
                {products.length} articles
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <Tilt key={product.id} max={4}>
                  <ProductCard
                    product={product}
                    storeSlug={store.slug}
                    storeName={store.name}
                  />
                </Tilt>
              ))}
            </div>
          </div>

          {/* ── Collection ── */}
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-[32px] leading-none text-ink">
              La galerie
            </h2>
            <span className="text-[13px] uppercase tracking-[0.1em] text-ink-3">
              {store.gallery.length} photo{store.gallery.length === 1 ? "" : "s"} du
              modèle
            </span>
          </div>

          {store.gallery.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {store.gallery.map((src, i) => (
                <div key={src} className="group flex flex-col gap-3">
                  <div className="plate relative aspect-[4/5] rounded-[10px] border border-line group-hover:border-brass-line transition-colors">
                    <Image
                      src={src}
                      alt={`${store.name} — photo ${i + 1}`}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="brass-glow" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Two pins carry no attachment at all — the carousel and Summer
               Market. Saying so beats an empty grid that reads as a bug. */
            <div className="card p-6 text-center">
              <p className="text-[17px] leading-[1.6] text-ink-3">
                Aucune photo sur ce point d&apos;intérêt dans le modèle.
              </p>
            </div>
          )}
        </div>

        {/* ════ Sidebar ════ */}
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          {/* About */}
          <div className="card p-5 flex flex-col gap-3.5">
            <span className="eyebrow">La maison</span>
            <p className="text-[13px] leading-[1.6] text-ink-2 text-pretty">
              {store.description}
            </p>
            <div className="h-px bg-line" />
            {[
              { k: "Catégorie", v: store.category },
              { k: "Niveau", v: LEVEL_LABELS[store.level] },
            ].map((row) => (
              <div key={row.k} className="flex justify-between text-[17px]">
                <span className="text-ink-3">{row.k}</span>
                <span className="text-ink">{row.v}</span>
              </div>
            ))}
          </div>

          {/* The pin's own links — the mall wrote these, not us.
              Two of the fourteen are deep links into a mall level rather than
              a brand's site; rewriteLink pulls those back to the in-app
              viewer so the scan host's address never reaches the page. Every
              other link is a real outbound link and is left untouched. */}
          {store.links.length > 0 && (
            <div className="p-5 rounded-xl border border-brass-line bg-brass-soft flex flex-col gap-2.5">
              <span className="eyebrow">Depuis la fiche du mall</span>
              {store.links.map((link) => {
                const target = rewriteLink(link.href, Object.values(MATTERPORT_SPACES));
                const className =
                  "text-[17px] leading-[1.5] text-ink hover:text-brass transition-colors underline decoration-brass-line underline-offset-4";

                return target.external ? (
                  <a
                    key={link.href}
                    href={target.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {link.label} →
                  </a>
                ) : (
                  <Link key={link.href} href={target.href} className={className}>
                    {link.label} →
                  </Link>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
