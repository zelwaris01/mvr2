import type { Product, Store } from "./types";

/**
 * PLACEHOLDER PRODUCTS. Nothing here is real.
 *
 * Read this before believing a price. Every name, variant and figure below is
 * invented to make the boutique pages look finished — none of it came from a
 * pin, a brand's site or a price list, and no shop has approved any of it.
 * The module is named `-demo` and kept apart from `stores-data.ts` precisely
 * so the two can never be mistaken for each other: that file is provenance
 * read out of the scans, this one is set dressing.
 *
 * The reason it is worth being loud about: an earlier version of this app
 * shipped an invented catalogue of eight brands that were not in the mall at
 * all, and it took a commit to tear out. Invented *products* under real shops
 * is a smaller claim than invented shops, but it is still a claim — a mall
 * showing a visitor "349 DH" is making a commercial statement. The section
 * that renders these is labelled as examples for that reason.
 *
 * To make it real: replace `catalogue` with the shop's own list and drop the
 * label in the boutique page. To remove it: delete this file and the products
 * section — nothing else imports it.
 *
 * ── Why it is a lookup and not a generator ──
 *
 * Products are chosen from a per-category list rather than assembled from
 * random parts, because a generator produces "Sérum en lin 3 coloris". A
 * name, its variant and its price are written together as one plausible
 * entry, and the shop's category picks the list. The offset that decides
 * *which* entries a shop gets is derived from its slug, so two Boutique
 * shops next to each other do not show an identical shelf — and it is a hash,
 * not a random draw, so the server and the browser always agree and a
 * rebuild never reshuffles the page.
 */

type Entry = { name: string; variant: string; price: number };

/** Eight per category. Every shop's category resolves to one of these. */
const catalogue: Record<string, Entry[]> = {
  Boutique: [
    { name: "Chemise en lin", variant: "Coton mélangé · 3 coloris", price: 349 },
    { name: "Blazer cintré", variant: "Doublé · taille 36 à 44", price: 899 },
    { name: "Robe midi", variant: "Viscose fluide", price: 549 },
    { name: "Sac à main cuir", variant: "Cuir pleine fleur", price: 1290 },
    { name: "Foulard en soie", variant: "90 × 90 cm", price: 229 },
    { name: "Pantalon large", variant: "Taille haute · 4 coloris", price: 399 },
    { name: "Ceinture tressée", variant: "Cuir · boucle laiton", price: 189 },
    { name: "Trench léger", variant: "Mi-saison · déperlant", price: 1150 },
  ],
  Mode: [
    { name: "Jean slim", variant: "Denim stretch · brut", price: 429 },
    { name: "Sweat à capuche", variant: "Molleton gratté", price: 299 },
    { name: "T-shirt coton bio", variant: "Lot de 2", price: 179 },
    { name: "Veste en jean", variant: "Coupe droite", price: 599 },
    { name: "Chemise oxford", variant: "Manches longues", price: 329 },
    { name: "Polo piqué", variant: "5 coloris", price: 249 },
    { name: "Short chino", variant: "Coton lavé", price: 219 },
    { name: "Baskets basses", variant: "Semelle gomme · 39-45", price: 649 },
  ],
  Lingerie: [
    { name: "Ensemble dentelle", variant: "Soutien-gorge + culotte", price: 379 },
    { name: "Soutien-gorge sans couture", variant: "Invisible · 85B-95D", price: 219 },
    { name: "Pyjama satin", variant: "Deux pièces", price: 449 },
    { name: "Nuisette", variant: "Dentelle brodée", price: 289 },
    { name: "Culotte coton", variant: "Lot de 3", price: 149 },
    { name: "Peignoir éponge", variant: "Coton 400 g/m²", price: 529 },
    { name: "Body dentelle", variant: "Dos nageur", price: 339 },
    { name: "Chaussettes douces", variant: "Lot de 2 paires", price: 89 },
  ],
  Beauté: [
    { name: "Sérum vitamine C", variant: "30 ml · éclat", price: 389 },
    { name: "Crème hydratante", variant: "50 ml · peaux sèches", price: 299 },
    { name: "Eau de parfum", variant: "50 ml · boisé floral", price: 890 },
    { name: "Rouge à lèvres mat", variant: "12 teintes", price: 169 },
    { name: "Palette teint", variant: "Poudre + blush", price: 349 },
    { name: "Mascara volume", variant: "Noir intense", price: 199 },
    { name: "Huile d'argan", variant: "100 ml · pressée à froid", price: 259 },
    { name: "Fond de teint fluide", variant: "SPF 20 · 8 nuances", price: 319 },
  ],
  Électronique: [
    { name: 'Téléviseur QLED 55"', variant: "4K · 120 Hz", price: 8990 },
    { name: "Réfrigérateur combiné", variant: "320 L · No Frost", price: 6490 },
    { name: "Machine à laver", variant: "9 kg · 1400 tr/min", price: 4290 },
    { name: "Climatiseur", variant: "12 000 BTU · inverter", price: 5590 },
    { name: "Aspirateur balai", variant: "Sans fil · 45 min", price: 1990 },
    { name: "Casque sans fil", variant: "Réduction de bruit", price: 1290 },
    { name: "Micro-ondes", variant: "25 L · gril", price: 1150 },
    { name: "Robot pâtissier", variant: "1000 W · bol 4,5 L", price: 2390 },
  ],
  Sport: [
    { name: "Chaussures running", variant: "Amorti · 39-46", price: 799 },
    { name: "Tapis de yoga", variant: "6 mm · antidérapant", price: 249 },
    { name: "Ballon de football", variant: "Taille 5 · cousu main", price: 189 },
    { name: "Haltères", variant: "2 × 5 kg · néoprène", price: 329 },
    { name: "Maillot d'entraînement", variant: "Mesh respirant", price: 219 },
    { name: "Sac de sport", variant: "45 L · compartiment chaussures", price: 359 },
    { name: "Gourde isotherme", variant: "750 ml · inox", price: 149 },
    { name: "Corde à sauter", variant: "Réglable · roulements", price: 99 },
  ],
  Alimentation: [
    { name: "Éclair chocolat", variant: "Pièce", price: 22 },
    { name: "Tarte aux fruits", variant: "Part individuelle", price: 34 },
    { name: "Macarons", variant: "Boîte de 6", price: 78 },
    { name: "Cheesecake", variant: "Part · coulis fruits rouges", price: 42 },
    { name: "Croissant au beurre", variant: "Pièce", price: 12 },
    { name: "Café latte", variant: "Grand format", price: 28 },
    { name: "Jus pressé", variant: "40 cl · orange", price: 25 },
    { name: "Cookie praliné", variant: "Pièce", price: 18 },
  ],
  Animation: [
    { name: "Tour de carrousel", variant: "Un tour · par enfant", price: 20 },
    { name: "Pass 5 tours", variant: "Carnet · sans expiration", price: 90 },
    { name: "Carte 10 tours", variant: "Carnet · sans expiration", price: 160 },
    { name: "Pass famille", variant: "4 personnes · 5 tours", price: 300 },
    { name: "Anniversaire enfant", variant: "10 invités · 1 h", price: 950 },
    { name: "Goûter d'anniversaire", variant: "Par enfant", price: 65 },
    { name: "Photo souvenir", variant: "Tirage 10 × 15", price: 40 },
    { name: "Pass saison", variant: "Illimité · 3 mois", price: 750 },
  ],
  Événement: [
    { name: "Entrée journée", variant: "Accès marché", price: 30 },
    { name: "Pass week-end", variant: "Samedi + dimanche", price: 50 },
    { name: "Panier artisan", variant: "Sélection de producteurs", price: 280 },
    { name: "Atelier enfants", variant: "45 min · dès 6 ans", price: 120 },
    { name: "Stand exposant", variant: "3 × 3 m · le week-end", price: 2400 },
    { name: "Dégustation guidée", variant: "6 produits · 1 h", price: 190 },
    { name: "Panier gourmand", variant: "Coffret cadeau", price: 420 },
    { name: "Pass exposant premium", variant: "Emplacement d'angle", price: 3600 },
  ],
};

/** Anything without its own list falls back to the general boutique shelf. */
const FALLBACK = catalogue.Boutique;

/** FNV-1a. Small, stable, and identical on the server and in the browser. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * The shop's shelf: eight products, in a rotation fixed by its slug.
 *
 * Images are borrowed from the pin's own photography, which is the one part of
 * this that is not invented. The first frame is skipped where there is more
 * than one, because it is usually the brand's logo and a logo makes a poor
 * product shot. Where the pin carries no photograph at all — the carrousel and
 * Summer Market — `image` is undefined and the card falls back to a lettered
 * plate rather than a broken frame.
 */
export function productsFor(store: Store): Product[] {
  const shelf = catalogue[store.category] ?? FALLBACK;
  const offset = hash(store.slug) % shelf.length;

  // Skip the logo frame when there is something else to use.
  const photos =
    store.gallery.length > 1 ? store.gallery.slice(1) : store.gallery;

  return shelf.map((_, i) => {
    const entry = shelf[(offset + i) % shelf.length];
    const id = `${store.slug}-${i}`;

    return {
      id,
      name: entry.name,
      variant: entry.variant,
      price: entry.price,
      image: photos.length ? photos[i % photos.length] : undefined,
      ...reduction(id, entry.price),
    };
  });
}

/** The percentages a shop is willing to print. Nothing weirder than these. */
const STEPS = [10, 15, 20, 25, 30, 40];

/**
 * Whether this product is reduced, and by how much.
 *
 * Two products in every seven, keyed off the id — so the same items are
 * reduced on every render and every rebuild, and a shop's shelf does not
 * reshuffle its sale stickers when someone reloads the page. Sprinkled rather
 * than applied to everything: a grid where every card shouts is a grid where
 * nothing does.
 *
 * The reduction runs backwards from the price on the shelf. `price` stays what
 * the shopper pays and `oldPrice` is derived above it, rounded to a tidy step
 * so the pair reads like a real ticket — 349 at 30% off gives "499 → 349", not
 * "498,57". The rounding can only push oldPrice up, never below price.
 */
function reduction(
  id: string,
  price: number,
): { oldPrice: number; discountPct: number } | Record<string, never> {
  const h = hash(id);
  if (h % 7 >= 2) return {};

  const discountPct = STEPS[(h >>> 3) % STEPS.length];
  const raw = price / (1 - discountPct / 100);

  // Round to 10 DH under 1000, to 100 DH above — the way tickets are written.
  const step = price >= 1000 ? 100 : 10;
  const oldPrice = Math.max(price + step, Math.round(raw / step) * step);

  return { oldPrice, discountPct };
}

/**
 * "8 990 DH".
 *
 * Grouped by hand rather than through Intl: a locale-aware formatter can
 * disagree between the server's ICU build and the browser's over which space
 * it puts between the thousands, and that difference is a hydration mismatch
 * on every price on the page.
 */
export function formatPrice(mad: number): string {
  return `${String(mad).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DH`;
}

/**
 * What a shop's shelf looks like from the outside.
 *
 * The directory cards were showing a photo count and a level and nothing a
 * shopper wants — "way too basic" was the fair verdict. This gives a card
 * something to say: how many articles, the cheapest of them, and whether
 * anything is reduced.
 *
 * Derived from the same `productsFor` the boutique page renders, so a card can
 * never advertise a price the shelf does not have.
 */
export function shelfSummary(store: Store): {
  count: number;
  from: number;
  bestDiscount: number;
} {
  const shelf = productsFor(store);
  return {
    count: shelf.length,
    from: Math.min(...shelf.map((p) => p.price)),
    // 0 when nothing on the shelf is reduced, so the caller can just test it.
    bestDiscount: shelf.reduce((n, p) => Math.max(n, p.discountPct ?? 0), 0),
  };
}
