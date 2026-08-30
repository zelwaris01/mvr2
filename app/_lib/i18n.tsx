"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

/**
 * French and English, switched in the browser.
 *
 * ── Why not routed locales ──
 *
 * The obvious Next answer is a `[locale]` segment and two URL trees. It was
 * not taken, for one hard reason: `page.tsx` builds the Matterport embed
 * addresses through `spaces.ts`, which must never reach the client bundle, so
 * the pages have to stay server components. A routed locale would work, but it
 * doubles every route and makes the language part of the address for a site
 * whose visitors will switch it once, if ever.
 *
 * So the language lives in the browser: a context here, a toggle in the
 * header, and `<T>` for the copy inside server-rendered trees. The pages stay
 * on the server, the scan host stays with them, and switching is instant with
 * no navigation.
 *
 * The cost is honest and worth stating: the *first* paint is French, and
 * page `metadata` — the tab title and the description crawlers read — is
 * French too, because it is generated on the server before any of this runs.
 * Everything a visitor actually reads on the page follows the toggle.
 *
 * ── The choice is remembered ──
 *
 * localStorage, through a tiny external store rather than state written from
 * an effect. The server has no storage to read, so the server snapshot is
 * always French; useSyncExternalStore hydrates against that and then re-reads
 * the real value on the client, which is precisely the case it exists for.
 * Reading storage during render instead would make the first client paint
 * disagree with the server's and React would throw the tree away.
 */

export type Locale = "fr" | "en";

const STORAGE_KEY = "mvr-locale";

type Vars = Record<string, string | number>;

/**
 * Every string the site says out loud.
 *
 * Flat keys, and both languages written side by side so a missing translation
 * is visible in the diff rather than at runtime. `{n}` and `{x}` are filled by
 * `t`. Plurals are separate keys, because French and English do not break at
 * the same place and a shared rule would be wrong for one of them.
 */
const FR: Record<string, string> = {
  // ── Chrome ──
  "nav.home": "Accueil",
  "nav.shops": "Boutiques",
  "nav.explore": "Explorer +",
  "nav.exploreShort": "Explorer",
  "nav.language": "Changer de langue",

  // ── Basket ──
  "cart.title": "Panier",
  "cart.items_one": "{n} article",
  "cart.items_other": "{n} articles",
  "cart.close": "Fermer le panier",
  "cart.aria_empty": "Panier vide",
  "cart.aria_one": "Panier, {n} article",
  "cart.aria_other": "Panier, {n} articles",
  "cart.empty": "Votre panier est vide",
  "cart.browse": "Parcourir les boutiques",
  "cart.total": "Total",
  "cart.note":
    "Panier de démonstration : les articles et les prix sont des exemples, et aucune commande n’est transmise.",
  "cart.clear": "Vider le panier",
  "cart.buy": "Achetez",
  "cart.decrease": "Retirer un {x}",
  "cart.increase": "Ajouter un {x}",
  "cart.remove": "Supprimer {x}",
  "cart.add": "Ajouter {x} au panier",

  // ── Hero ──
  "hero.line1": "Explorez le mall",
  "hero.beat1": "Explorez",
  "hero.beat2": "Découvrez",
  "hero.beat3": "Répondez",
  "hero.beat4": "Gagnez",
  "hero.alt":
    "Un visiteur casqué en réalité virtuelle, main tendue vers un motif lumineux, devant une porte marocaine en zellige ouverte sur une ville au crépuscule",

  // ── The mall's own visit ──
  "mall.eyebrow": "Visite 3D",
  "mall.title": "Le mall, niveau par niveau",
  "mall.rail": "Niveaux du mall",
  "mall.hide": "Masquer le sélecteur de niveau",
  "mall.show": "Afficher le sélecteur de niveau",
  "mall.shopping": "Espace Shopping",
  "mall.food": "Food Court",

  // ── Directory ──
  "dir.title": "Les Boutiques",
  "dir.fullTitle": "Le répertoire des maisons",
  "dir.all": "Tout voir",
  "dir.countAll": "{n} enseignes & espaces",
  "dir.countFiltered": "{x} · {n} sur {total}",
  "dir.empty": "Aucune boutique dans cette catégorie",
  "dir.back": "Revenir à {x}",
  "dir.backAll": "toutes les boutiques",
  "dir.from": "dès ",
  "dir.articles": "{n} articles",

  // ── Virtual visits ──
  "visits.eyebrow": "MVR World",
  "visits.title": "Les visites virtuelles",

  // ── A shop ──
  "shop.notFound": "Boutique introuvable",
  "shop.back": "← Retour au répertoire",
  "shop.backShort": "Retour au répertoire",
  "shop.gallery": "La galerie",
  "shop.photos_one": "{n} photo du modèle",
  "shop.photos_other": "{n} photos du modèle",
  "shop.noPhotos": "Aucune photo sur ce point d’intérêt dans le modèle.",
  "shop.about": "La maison",
  "shop.category": "Catégorie",
  "shop.level": "Niveau",
  "shop.links": "Depuis la fiche du mall",

  // ── A visit ──
  "visit.back": "← Retour",
  "visit.mall": "Le mall",

  // ── Levels ──
  "level.N0": "Rez-de-chaussée",
  "level.N1": "Premier étage",

  // ── Shop categories ──
  "cat.Alimentation": "Alimentation",
  "cat.Animation": "Animation",
  "cat.Beauté": "Beauté",
  "cat.Boutique": "Boutique",
  "cat.Lingerie": "Lingerie",
  "cat.Mode": "Mode",
  "cat.Sport": "Sport",
  "cat.Électronique": "Électronique",
  "cat.Événement": "Événement",

  // ── Visit categories ──
  "vcat.Hôtellerie": "Hôtellerie",
  "vcat.Art & Expo": "Art & Expo",
  "vcat.Showroom": "Showroom",
  "vcat.Immobilier": "Immobilier",
  "vcat.Patrimoine Culturel": "Patrimoine Culturel",
};

const EN: Record<string, string> = {
  "nav.home": "Home",
  "nav.shops": "Shops",
  "nav.explore": "Explore +",
  "nav.exploreShort": "Explore",
  "nav.language": "Change language",

  "cart.title": "Basket",
  "cart.items_one": "{n} item",
  "cart.items_other": "{n} items",
  "cart.close": "Close basket",
  "cart.aria_empty": "Basket empty",
  "cart.aria_one": "Basket, {n} item",
  "cart.aria_other": "Basket, {n} items",
  "cart.empty": "Your basket is empty",
  "cart.browse": "Browse the shops",
  "cart.total": "Total",
  "cart.note":
    "Demonstration basket: the articles and prices are examples, and no order is placed.",
  "cart.clear": "Empty basket",
  "cart.buy": "Buy",
  "cart.decrease": "Remove one {x}",
  "cart.increase": "Add one {x}",
  "cart.remove": "Remove {x}",
  "cart.add": "Add {x} to the basket",

  "hero.line1": "Explore the mall",
  "hero.beat1": "Explore",
  "hero.beat2": "Discover",
  "hero.beat3": "Answer",
  "hero.beat4": "Win",
  "hero.alt":
    "A visitor in a virtual-reality headset, hand reaching towards a glowing pattern, before a Moroccan zellige doorway opening onto a city at dusk",

  "mall.eyebrow": "3D tour",
  "mall.title": "The mall, floor by floor",
  "mall.rail": "Mall floors",
  "mall.hide": "Hide the floor selector",
  "mall.show": "Show the floor selector",
  "mall.shopping": "Shopping Area",
  "mall.food": "Food Court",

  "dir.title": "The Shops",
  "dir.fullTitle": "The full directory",
  "dir.all": "View all",
  "dir.countAll": "{n} shops & spaces",
  "dir.countFiltered": "{x} · {n} of {total}",
  "dir.empty": "No shop in this category",
  "dir.back": "Back to {x}",
  "dir.backAll": "all the shops",
  "dir.from": "from ",
  "dir.articles": "{n} items",

  "visits.eyebrow": "MVR World",
  "visits.title": "Virtual tours",

  "shop.notFound": "Shop not found",
  "shop.back": "← Back to the directory",
  "shop.backShort": "Back to the directory",
  "shop.gallery": "The gallery",
  "shop.photos_one": "{n} photograph from the model",
  "shop.photos_other": "{n} photographs from the model",
  "shop.noPhotos": "No photograph on this point of interest in the model.",
  "shop.about": "About",
  "shop.category": "Category",
  "shop.level": "Floor",
  "shop.links": "From the mall's listing",

  "visit.back": "← Back",
  "visit.mall": "The mall",

  "level.N0": "Ground floor",
  "level.N1": "First floor",

  "cat.Alimentation": "Food & Drink",
  "cat.Animation": "Entertainment",
  "cat.Beauté": "Beauty",
  "cat.Boutique": "Boutique",
  "cat.Lingerie": "Lingerie",
  "cat.Mode": "Fashion",
  "cat.Sport": "Sport",
  "cat.Électronique": "Electronics",
  "cat.Événement": "Event",

  "vcat.Hôtellerie": "Hospitality",
  "vcat.Art & Expo": "Art & Exhibition",
  "vcat.Showroom": "Showroom",
  "vcat.Immobilier": "Real Estate",
  "vcat.Patrimoine Culturel": "Cultural Heritage",
};

const TABLES: Record<Locale, Record<string, string>> = { fr: FR, en: EN };

function fill(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  /** A string in the current language, with {placeholders} filled. */
  t: (key: string, vars?: Vars) => string;
  /** Singular or plural by `n`, choosing `<key>_one` or `<key>_other`. */
  tn: (key: string, n: number, vars?: Vars) => string;
};

const LocaleContext = createContext<Ctx | null>(null);

/**
 * The store behind the toggle. Module scope, so every subscriber sees one
 * value and a switch anywhere updates the header, the drawer and the page in
 * the same commit.
 */
let current: Locale = read();
const listeners = new Set<() => void>();

function read(): Locale {
  if (typeof window === "undefined") return "fr";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "fr";
  } catch {
    // Private mode, blocked storage: French, and nothing breaks.
    return "fr";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    () => current,
    // The server has no storage, so it always renders French and the client
    // re-reads once hydrated.
    () => "fr" as Locale,
  );

  // The document's own language attribute has to follow, or a screen reader
  // announces English copy in a French voice.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    current = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice holds for this page either way.
    }
    listeners.forEach((l) => l());
  };

  const table = TABLES[locale];
  const t = (key: string, vars?: Vars) => fill(table[key] ?? key, vars);
  const tn = (key: string, n: number, vars?: Vars) =>
    fill(table[`${key}_${n === 1 ? "one" : "other"}`] ?? key, { n, ...vars });

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, tn }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale outside LocaleProvider");
  return ctx;
}

/**
 * One translated string, usable from a server-rendered tree.
 *
 * The pages stay server components, so they cannot call the hook. They render
 * this instead: a client leaf that resolves the key once the provider is
 * mounted. Use it for text; for an attribute — an alt, a title, an aria-label
 * — the component around it has to be a client component and call `t`.
 */
export function T({ k, vars, n }: { k: string; vars?: Vars; n?: number }) {
  const { t, tn } = useLocale();
  return <>{n === undefined ? t(k, vars) : tn(k, n, vars)}</>;
}
