import type { Product, Store } from "./types";
import { STORES } from "./stores-data";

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
 * ── One entry, one shop, one photograph ──
 *
 * Every shop used to be handed the whole of its category's list, rotated by a
 * hash of its slug. Five Boutique shops therefore sold the same eight things
 * in five different orders, and browsing the directory meant reading "Trench
 * léger · 1 150 DH" five times. Worse, a shop with four photographs and eight
 * products cycled its images, so the same picture appeared twice on one shelf
 * under two different names and two different prices — and ROSABELLA, which
 * has exactly one photograph, printed that photograph eight times, once at
 * 1 290 DH for a handbag.
 *
 * So the lists are now consumed rather than rotated. The shops of a category
 * are walked in roster order and each takes the next unused run of entries,
 * so no product appears on two shelves anywhere in the app. And a shop takes
 * as many products as it has photographs to put beside them — never more —
 * so no photograph is ever used twice on the same page.
 *
 * That makes the list lengths load-bearing. A category needs at least as many
 * entries as the sum of its shops' shelves; there is slack in each one, but
 * adding a sixth Boutique to the roster means adding entries here too, or it
 * arrives with a short shelf. Prices stay inside what the category could
 * plausibly charge: nothing in Alimentation reaches three figures, and nothing
 * in Boutique pretends a scarf costs what a television does.
 */

type Entry = { name: string; variant: string; price: number };

/**
 * Per category, in the order shops draw from them.
 *
 * Sized against the roster with room to spare — see the note above on why the
 * lengths matter. Boutique is much the longest because five shops share it.
 */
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
    { name: "Cardigan maille", variant: "Laine mélangée", price: 459 },
    { name: "Jupe plissée", variant: "Midi · doublée", price: 379 },
    { name: "Chemisier satiné", variant: "Col montant", price: 329 },
    { name: "Caban court", variant: "Drap de laine", price: 1290 },
    { name: "Sac bandoulière", variant: "Cuir grainé", price: 749 },
    { name: "Portefeuille cuir", variant: "12 emplacements", price: 289 },
    { name: "Écharpe cachemire", variant: "Tissée · 180 cm", price: 549 },
    { name: "Gants cuir", variant: "Doublure soie", price: 319 },
    { name: "Bonnet côtelé", variant: "Laine mérinos", price: 149 },
    { name: "Chapeau feutre", variant: "Bord souple", price: 399 },
    { name: "Lunettes de soleil", variant: "Verres polarisés", price: 690 },
    { name: "Montre bracelet cuir", variant: "Boîtier acier 38 mm", price: 1450 },
    { name: "Bracelet jonc", variant: "Laiton doré", price: 219 },
    { name: "Collier fin", variant: "Plaqué or · 45 cm", price: 349 },
    { name: "Boucles d'oreilles", variant: "Créoles · acier doré", price: 179 },
    { name: "Pochette soirée", variant: "Satin · chaîne amovible", price: 429 },
    { name: "Parapluie canne", variant: "Manche bois", price: 199 },
    { name: "Sac cabas toile", variant: "Anses cuir", price: 359 },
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
    { name: "Pull col rond", variant: "Coton peigné", price: 279 },
    { name: "Pantalon cargo", variant: "Toile lavée", price: 359 },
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
    { name: "Friteuse sans huile", variant: "5,5 L · écran tactile", price: 1290 },
    { name: "Barre de son", variant: "2.1 · caisson sans fil", price: 2190 },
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
    { name: "Pain au chocolat", variant: "Pièce", price: 14 },
    { name: "Msemen au miel", variant: "Deux pièces", price: 20 },
    { name: "Thé à la menthe", variant: "Théière · 2 verres", price: 24 },
    { name: "Jus d'avocat", variant: "40 cl", price: 30 },
    { name: "Salade César", variant: "Bol · poulet grillé", price: 68 },
    { name: "Sandwich club", variant: "Servi avec frites", price: 72 },
    { name: "Pizza margherita", variant: "26 cm", price: 65 },
    { name: "Burger maison", variant: "Steak 150 g · cheddar", price: 85 },
    { name: "Glace deux boules", variant: "Cornet ou pot", price: 32 },
    { name: "Tiramisu", variant: "Part individuelle", price: 45 },
    { name: "Smoothie fruits rouges", variant: "40 cl", price: 38 },
    { name: "Assiette de crêpes", variant: "Trois pièces · sirop", price: 48 },
  ],
  Animation: [
    { name: "Tour de carrousel", variant: "Un tour · par enfant", price: 20 },
    { name: "Pass 5 tours", variant: "Carnet · sans expiration", price: 90 },
    { name: "Carte 10 tours", variant: "Carnet · sans expiration", price: 160 },
    { name: "Pass famille", variant: "4 personnes · 5 tours", price: 300 },
    { name: "Goûter d'anniversaire", variant: "Par enfant", price: 65 },
    { name: "Photo souvenir", variant: "Tirage 10 × 15", price: 40 },
  ],
  Événement: [
    { name: "Entrée journée", variant: "Accès marché", price: 30 },
    { name: "Pass week-end", variant: "Samedi + dimanche", price: 50 },
    { name: "Panier artisan", variant: "Sélection de producteurs", price: 280 },
    { name: "Atelier enfants", variant: "45 min · dès 6 ans", price: 120 },
    { name: "Dégustation guidée", variant: "6 produits · 1 h", price: 190 },
    { name: "Panier gourmand", variant: "Coffret cadeau", price: 420 },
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

/** The longest shelf any one shop gets, however many photographs it has. */
const MAX_SHELF = 6;

/** What a shop with no photographs at all shows, on lettered plates. */
const SHELF_WITHOUT_PHOTOS = 3;

/**
 * The photographs a shop can put beside a product.
 *
 * The first frame is skipped where there is more than one, because it is
 * usually the brand's logo and a logo makes a poor product shot.
 */
function usablePhotos(store: Store): string[] {
  return store.gallery.length > 1 ? store.gallery.slice(1) : store.gallery;
}

/** How many products this shop shows: one per photograph, within the cap. */
function shelfSize(store: Store): number {
  const photos = usablePhotos(store).length;
  return photos === 0 ? SHELF_WITHOUT_PHOTOS : Math.min(photos, MAX_SHELF);
}

/**
 * Where in its category's list a shop's run begins.
 *
 * The shops of a category are walked in roster order and each consumes the
 * next unused run, so two shops never draw the same entry. It reads STORES
 * rather than taking an index, so a caller cannot get it wrong, and it is
 * pure arithmetic over a frozen array — same answer on the server, in the
 * browser, and after a rebuild.
 */
function shelfStart(store: Store, roster: Store[]): number {
  let start = 0;
  for (const other of roster) {
    if (other.slug === store.slug) break;
    if (other.category === store.category) start += shelfSize(other);
  }
  return start;
}

/**
 * The shop's shelf: one product per photograph, and no product twice.
 *
 * Images are borrowed from the pin's own photography, which is the one part of
 * this that is not invented — and each is used exactly once, which is what
 * fixes the shelves that showed one picture under four different names. Where
 * the pin carries no photograph at all — the carrousel and Summer Market —
 * `image` is undefined and the card falls back to a lettered plate.
 *
 * `roster` is a parameter with the real roster as its default, so the run
 * arithmetic is testable against a made-up list without a caller ever having
 * to pass one. stores-data does not import this file, so the dependency runs
 * one way only.
 */
export function productsFor(store: Store, roster: Store[] = STORES): Product[] {
  const shelf = catalogue[store.category] ?? FALLBACK;
  const photos = usablePhotos(store);
  const start = shelfStart(store, roster);

  // If a category ever runs short — a shop added here without entries added
  // there — the shelf ends early rather than wrapping round and repeating.
  const size = Math.min(shelfSize(store), Math.max(0, shelf.length - start));

  return Array.from({ length: size }, (_, i) => {
    const entry = shelf[start + i];
    const id = `${store.slug}-${i}`;

    return {
      id,
      name: entry.name,
      variant: entry.variant,
      price: entry.price,
      image: photos[i],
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
 * "498,57". The step follows the size of the price, so a 12 DH pastry is not
 * marked down from a round hundred. The rounding can only push oldPrice up,
 * never below price.
 */
function reduction(
  id: string,
  price: number,
): { oldPrice: number; discountPct: number } | Record<string, never> {
  const h = hash(id);
  if (h % 7 >= 2) return {};

  const discountPct = STEPS[(h >>> 3) % STEPS.length];
  const raw = price / (1 - discountPct / 100);

  const step = price >= 1000 ? 100 : price >= 100 ? 10 : 1;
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
  return `${String(mad).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DH`;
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
    // Guarded: Math.min of nothing is Infinity, and a card must never print it.
    from: shelf.length ? Math.min(...shelf.map((p) => p.price)) : 0,
    // 0 when nothing on the shelf is reduced, so the caller can just test it.
    bestDiscount: shelf.reduce((n, p) => Math.max(n, p.discountPct ?? 0), 0),
  };
}
