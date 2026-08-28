"use client";

import { useState } from "react";
import { STORES } from "@/app/_lib/stores-data";
import { StoreCard } from "@/app/_components/StoreCard";
import { SectionTitle } from "@/app/_components/SectionTitle";

/**
 * Built from the roster, not typed by hand: the old list named Chaussures —
 * a category no shop in either scan belongs to — and had no Électronique,
 * Lingerie, Animation or Événement, so four real shops were unreachable by
 * filter. Tag a shop in Workshop and its category appears here on its own.
 */
const CATEGORIES = [
  "Tout",
  ...[...new Set(STORES.map((s) => s.category))].sort((a, b) =>
    a.localeCompare(b, "fr")
  ),
];

export default function StoresPage() {
  const [filter, setFilter] = useState("Tout");

  const filteredStores =
    filter === "Tout" ? STORES : STORES.filter((s) => s.category === filter);


  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-[34px] pt-10 md:pt-14 pb-16 md:pb-24 flex flex-col gap-6 md:gap-[26px] animate-fade-up">
      <SectionTitle
        eyebrow={`Arribat Center · ${STORES.length} boutiques`}
        action={
          <div className="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-1 px-1 py-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`pill flex-shrink-0 ${filter === cat ? "pill-on" : "pill-off"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        }
      >
        Le répertoire des maisons
      </SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
        {filteredStores.map((store) => (
          <StoreCard key={store.slug} store={store} />
        ))}
      </div>

      {filteredStores.length === 0 && (
        <div className="text-center py-24">
          <p className="font-display text-[22px] text-ink-2">
            Aucune boutique dans cette catégorie
          </p>
          <button onClick={() => setFilter("Tout")} className="btn btn-ghost mt-6">
            Voir toutes les boutiques
          </button>
        </div>
      )}
    </div>
  );
}
