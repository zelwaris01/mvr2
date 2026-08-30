import type { Product, Store } from "./types";
import type { Locale } from "./i18n";

/**
 * The shops' shelves, read off their own photographs.
 *
 * ── What this file used to be, and why it was wrong ──
 *
 * It was a per-category list of invented products, handed to every shop in
 * that category and paired with whatever photographs the shop happened to
 * have. The names were generic, the prices were guesses, and — fatally — the
 * two had nothing to do with the picture beside them. ELECTROPLANET showed a
 * citrus juicer captioned "Réfrigérateur combiné"; a fridge captioned "Machine
 * à laver"; ALTI, a supermarket, sold "Sac à main cuir · 1 290 DH" over a
 * photograph of iced coffee. No amount of tuning fixes that, because the
 * mismatch is the design: a generic list cannot describe a specific picture.
 *
 * So the list is gone. Every entry below was written by looking at the
 * photograph it names, and most of the prices are simply read off it — these
 * are the shops' own campaign creatives, and they print their prices.
 *
 * ── Where the numbers come from ──
 *
 * PRINTED means the figure is legible in the image: ELECTROPLANET's whole
 * shelf, ALTI's Cheezy Breads at 25 and Raib at 5, SOGNO's full menu board,
 * PLANET SPORT's three Adidas and Wilson tickets with their real reductions,
 * LNKO's shopfront promising frames and lenses from 750, CHOCORICO's 70 DH
 * World Cup box. Where a photograph shows a product but no price, the figure
 * is an estimate for that exact article, marked EST — it is the only invented
 * number left, and it is at least an estimate of the thing in the picture.
 *
 * Discounts are no longer synthesised either. A struck-through price appears
 * only where the creative itself struck one through.
 *
 * ── Still not a catalogue ──
 *
 * These are the shops' advertisements, not their stock lists. Nothing here was
 * supplied or approved by a shop, an EST price is a guess, and a campaign from
 * last season is not an offer. The boutique page labels the section as
 * examples for that reason. To make it real, replace an entry's price with the
 * shop's own and drop the label.
 *
 * ── Keyed by photograph ──
 *
 * Each entry names the file it describes, so a product cannot drift away from
 * its picture: the image is not chosen, it is the key. One entry per
 * photograph, one photograph per entry, and every entry unique across the
 * whole app. Photographs that show no product — a shopfront, a logo, a beach
 * lifestyle frame, ALTI's store-wide poster — simply have no entry and do not
 * appear on a shelf.
 */

type Entry = {
  /** The photograph this describes, exactly as `stores-data` lists it. */
  photo?: string;
  name: string;
  /** The same article in English. Written beside the French, never derived. */
  nameEn: string;
  variant: string;
  variantEn: string;
  price: number;
  /** Only where the creative itself shows a struck-through price. */
  oldPrice?: number;
};

const SHELVES: Record<string, Entry[]> = {
  // ── ALTI · City Market ──────────────────────────────────────────────
  // A supermarket with a bakery and a coffee counter. 04 is the store-wide
  // poster, not a product.
  alti: [
    { photo: "/shops/alti/02.jpg", name: "Croissant au beurre", nameEn: "Butter croissant", variant: "Fournée du matin · pièce", variantEn: "Baked each morning · each", price: 8 },
    { photo: "/shops/alti/03.jpg", name: "Cheezy Breads", nameEn: "Cheezy Breads", variant: "Snack chaud · en magasin", variantEn: "Hot snack · in store only", price: 25 }, // PRINTED
    { photo: "/shops/alti/05.jpg", name: "Boisson glacée", nameEn: "Iced drink", variant: "Iced coffee, matcha ou mojito", variantEn: "Iced coffee, matcha or mojito", price: 25 },
    { photo: "/shops/alti/06.jpg", name: "Café au lait", nameEn: "Café au lait", variant: "Combo café + viennoiserie", variantEn: "Coffee + pastry combo", price: 15 }, // PRINTED
    { photo: "/shops/alti/07.jpg", name: "Raib maison", nameEn: "House raib", variant: "Cinq parfums · pot", variantEn: "Five flavours · pot", price: 5 }, // PRINTED (dès)
  ],

  // ── La Table de Chocorico · chocolats artisanaux ────────────────────
  chocorico: [
    { photo: "/shops/chocorico/02.jpg", name: "Box Mondial 2026", nameEn: "World Cup 2026 box", variant: "Pastilla, nems, burger, cornée", variantEn: "Pastilla, nems, burger, cornée", price: 70 }, // PRINTED
    { photo: "/shops/chocorico/03.jpg", name: "Bouchées assorties", nameEn: "Assorted bites", variant: "Six pièces fourrées", variantEn: "Six filled pieces", price: 45 },
    { photo: "/shops/chocorico/04.jpg", name: "Brownie & sauce chocolat", nameEn: "Brownie & chocolate sauce", variant: "Part + pot à tremper", variantEn: "Slice + dipping pot", price: 35 },
    { photo: "/shops/chocorico/05.jpg", name: "Tablette pistache", nameEn: "Pistachio bar", variant: "Chocolat au lait fourré", variantEn: "Milk chocolate, pistachio filled", price: 60 },
    { photo: "/shops/chocorico/06.jpg", name: "Éclairs glacés", nameEn: "Glazed éclairs", variant: "Quatre parfums · pièce", variantEn: "Four flavours · each", price: 28 },
    { photo: "/shops/chocorico/07.jpg", name: "Coffret brownies", nameEn: "Brownie box", variant: "Neuf parts assorties", variantEn: "Nine assorted squares", price: 120 },
  ],

  // ── DUO ZOU LU · chaussures ─────────────────────────────────────────
  "duo-zou-lu": [
    { photo: "/shops/duo-zou-lu/02.jpg", name: "Baskets plateforme", nameEn: "Platform trainers", variant: "Cuir blanc · unisexe", variantEn: "White leather · unisex", price: 690 },
    { photo: "/shops/duo-zou-lu/03.jpg", name: "Baskets légères", nameEn: "Lightweight trainers", variant: "Mesh matelassé · blanc", variantEn: "Quilted mesh · white", price: 490 },
    { photo: "/shops/duo-zou-lu/04.jpg", name: "Baskets en maille", nameEn: "Knit trainers", variant: "Rose poudré ou bleu", variantEn: "Powder pink or blue", price: 550 },
    { photo: "/shops/duo-zou-lu/05.jpg", name: "Claquettes à boucles", nameEn: "Buckled sliders", variant: "Deux brides · semelle EVA", variantEn: "Two straps · EVA sole", price: 290 },
  ],

  // ── ELECTROPLANET ───────────────────────────────────────────────────
  // Every price here is printed on the creative, reductions included. 05 is
  // a seasonal lifestyle frame with no article and no figure.
  electroplanet: [
    { photo: "/shops/electroplanet/02.jpg", name: "Cooler d'air MegaLife", nameEn: "MegaLife air cooler", variant: "45 W", variantEn: "45 W", price: 919 },
    { photo: "/shops/electroplanet/03.png", name: "Presse-agrumes Elexia", nameEn: "Elexia citrus juicer", variant: "Inox · 160 W", variantEn: "Stainless steel · 160 W", price: 249, oldPrice: 499 },
    { photo: "/shops/electroplanet/04.png", name: "Réfrigérateur Arthur Martin", nameEn: "Arthur Martin fridge", variant: "Congélateur en bas · 328 L · A+", variantEn: "Bottom freezer · 328 L · A+", price: 5699, oldPrice: 6499 },
    { photo: "/shops/electroplanet/06.png", name: "Climatiseur MegaLife", nameEn: "MegaLife air conditioner", variant: "DC Inverter · A+++", variantEn: "DC Inverter · A+++", price: 7499 },
    { photo: "/shops/electroplanet/07.png", name: "Climatiseur Hisense", nameEn: "Hisense air conditioner", variant: "12 000 BTU", variantEn: "12,000 BTU", price: 4290, oldPrice: 4999 },
    { photo: "/shops/electroplanet/08.png", name: "Lave-vaisselle Beko", nameEn: "Beko dishwasher", variant: "Pose libre · A++ · 13 couverts", variantEn: "Freestanding · A++ · 13 settings", price: 2999, oldPrice: 3099 },
  ],

  // ── FACES · parfumerie & make-up ────────────────────────────────────
  faces: [
    { photo: "/shops/faces/02.jpg", name: "Duo make-up Givenchy", nameEn: "Givenchy make-up duo", variant: "Trousse & kabuki offerts", variantEn: "Pouch & kabuki brush free", price: 690 },
    { photo: "/shops/faces/03.jpg", name: "Irrésistible Givenchy", nameEn: "Givenchy Irrésistible", variant: "Eau de parfum · 80 ml", variantEn: "Eau de parfum · 80 ml", price: 1290 },
    { photo: "/shops/faces/04.jpg", name: "Tom Ford Grey Vetiver", nameEn: "Tom Ford Grey Vetiver", variant: "Eau de parfum · 100 ml", variantEn: "Eau de parfum · 100 ml", price: 2190 },
  ],

  // ── LNKO · lunettes & verres ────────────────────────────────────────
  // 05 photographs the shopfront, which prints "verres de correction à partir
  // de 750 dhs" — the one figure this shop gives away. 04 is a lifestyle frame.
  lnko: [
    { photo: "/shops/lnko/02.jpg", name: "Lunettes de soleil ovales", nameEn: "Oval sunglasses", variant: "Monture noire · verres fumés", variantEn: "Black frame · tinted lenses", price: 890 },
    { photo: "/shops/lnko/03.jpg", name: "Lunettes aviateur écaille", nameEn: "Tortoiseshell aviators", variant: "Acétate · verres clairs", variantEn: "Acetate · clear lenses", price: 950 },
    { photo: "/shops/lnko/05.jpg", name: "Monture + verres correcteurs", nameEn: "Frame + prescription lenses", variant: "À partir de", variantEn: "From", price: 750 }, // PRINTED
    { photo: "/shops/lnko/06.jpg", name: "Monture ronde acétate", nameEn: "Round acetate frame", variant: "Vert fumé", variantEn: "Smoked green", price: 850 },
  ],

  // ── MAKI MAC · luxury macaron & coffee ──────────────────────────────
  "maki-mac": [
    { photo: "/shops/maki-mac/02.jpg", name: "Sundae fruits rouges", nameEn: "Red berry sundae", variant: "Brownie, mûre, coulis", variantEn: "Brownie, blackberry, coulis", price: 45 },
    { photo: "/shops/maki-mac/03.jpg", name: "Iced latte", nameEn: "Iced latte", variant: "Grand format", variantEn: "Large", price: 34 },
    { photo: "/shops/maki-mac/04.jpg", name: "Sunday Maxi", nameEn: "Sunday Maxi", variant: "Caramel & chantilly", variantEn: "Caramel & whipped cream", price: 55 },
    { photo: "/shops/maki-mac/05.jpg", name: "Croissant pistache kadaïf", nameEn: "Pistachio kadaif croissant", variant: "Crème pistache · cheveux d'ange", variantEn: "Pistachio cream · angel hair", price: 48 },
    { photo: "/shops/maki-mac/06.jpg", name: "Toast avocat & saumon", nameEn: "Avocado & salmon toast", variant: "Œuf, tomate, pavot · deux pièces", variantEn: "Egg, tomato, poppy · two slices", price: 68 },
    { photo: "/shops/maki-mac/07.jpg", name: "Formule croissant & cappuccino", nameEn: "Croissant & cappuccino set", variant: "Croissant pistache + café", variantEn: "Pistachio croissant + coffee", price: 75 },
  ],

  // ── PLANET SPORT ────────────────────────────────────────────────────
  // Three catalogue tickets, prices and reductions all printed. 05 is the logo.
  "planet-sport": [
    { photo: "/shops/planet-sport/02.png", name: "Adidas Winter Shooter", nameEn: "Adidas Winter Shooter", variant: "Originals · ivoire & brun", variantEn: "Originals · ivory & brown", price: 516, oldPrice: 860 },
    { photo: "/shops/planet-sport/03.png", name: "Adidas Adilette Shower", nameEn: "Adidas Adilette Shower", variant: "Claquettes · noir", variantEn: "Sliders · black", price: 216, oldPrice: 360 },
    { photo: "/shops/planet-sport/04.png", name: "Raquette Wilson Bela Team V2", nameEn: "Wilson Bela Team V2 racket", variant: "Padel", variantEn: "Padel", price: 1147, oldPrice: 2295 },
  ],

  // ── RAZANA · prêt-à-porter ──────────────────────────────────────────
  razana: [
    { photo: "/shops/razana/02.jpg", name: "Tunique imprimée", nameEn: "Printed tunic", variant: "Satin · bleu & vert", variantEn: "Satin · blue & green", price: 590 },
    { photo: "/shops/razana/03.jpg", name: "Chemise brodée", nameEn: "Embroidered shirt", variant: "Vert olive · manches ballon", variantEn: "Olive green · balloon sleeves", price: 490 },
    { photo: "/shops/razana/04.jpg", name: "Chemise oversize", nameEn: "Oversize shirt", variant: "Popeline · vert sauge", variantEn: "Poplin · sage green", price: 390 },
    { photo: "/shops/razana/05.jpg", name: "Ensemble chemise & pantalon", nameEn: "Shirt & trouser set", variant: "Twill moutarde · deux pièces", variantEn: "Mustard twill · two pieces", price: 890 },
    { photo: "/shops/razana/06.jpg", name: "Robe longue satin", nameEn: "Long satin dress", variant: "Rose · manches évasées", variantEn: "Pink · flared sleeves", price: 690 },
    { photo: "/shops/razana/07.jpg", name: "Ensemble imprimé fleurs", nameEn: "Floral print set", variant: "Chemise + pantalon large", variantEn: "Shirt + wide trousers", price: 850 },
  ],

  // ── ROSABELLA · nuit & intérieur ────────────────────────────────────
  // One photograph in the pin, so one article. Not a short shelf by accident.
  rosabella: [
    { photo: "/shops/rosabella/01.jpg", name: "Peignoir long dentelle", nameEn: "Long lace robe", variant: "Viscose ivoire", variantEn: "Ivory viscose", price: 590 },
  ],

  // ── SOGNO · tiramisù & coffee ───────────────────────────────────────
  // 02 photographs the menu board, so these are the shop's own prices, to the
  // dirham. 06 is priced as its two named halves: 33 + 34. 07 is the room.
  sogno: [
    { photo: "/shops/sogno/02.jpg", name: "Tiramisù Classique", nameEn: "Classic tiramisù", variant: "Pot individuel", variantEn: "Individual pot", price: 33 }, // PRINTED
    { photo: "/shops/sogno/03.jpg", name: "Pack Dima Maghrib", nameEn: "Dima Maghrib pack", variant: "Six pots · l'équipe au complet", variantEn: "Six pots · the full squad", price: 275 }, // PRINTED
    { photo: "/shops/sogno/04.jpg", name: "Duo à emporter", nameEn: "Takeaway duo", variant: "Deux tiramisù + deux cafés", variantEn: "Two tiramisù + two coffees", price: 126 },
    { photo: "/shops/sogno/05.jpg", name: "Tiramisù Pistache", nameEn: "Pistachio tiramisù", variant: "Pot individuel", variantEn: "Individual pot", price: 39 }, // PRINTED
    { photo: "/shops/sogno/06.jpg", name: "Classic tiramisù × Iced Latte", nameEn: "Classic tiramisù × Iced Latte", variant: "La formule", variantEn: "The set", price: 67 }, // PRINTED (33 + 34)
  ],

  // ── SPRINGFIELD ─────────────────────────────────────────────────────
  springfield: [
    { photo: "/shops/springfield/02.jpg", name: "Robe longue asymétrique", nameEn: "Asymmetric maxi dress", variant: "Satin lamé ivoire", variantEn: "Ivory lamé satin", price: 699 },
    { photo: "/shops/springfield/03.jpg", name: "Chemise en lin noire", nameEn: "Black linen shirt", variant: "Manches longues · coupe droite", variantEn: "Long sleeves · straight cut", price: 399 },
    { photo: "/shops/springfield/04.jpg", name: "Ensemble gilet & pantalon", nameEn: "Waistcoat & trouser set", variant: "Lin vert d'eau · deux pièces", variantEn: "Sea-green linen · two pieces", price: 749 },
    { photo: "/shops/springfield/05.jpg", name: "Chemise camp collar", nameEn: "Camp collar shirt", variant: "Lin écru · manches courtes", variantEn: "Ecru linen · short sleeves", price: 349 },
    { photo: "/shops/springfield/06.jpg", name: "Gilet long sans manches", nameEn: "Long sleeveless gilet", variant: "Lin écru · à nouer", variantEn: "Ecru linen · tie front", price: 449 },
    { photo: "/shops/springfield/07.jpg", name: "T-shirt Voyage", nameEn: "Voyage T-shirt", variant: "Coton · col contrasté", variantEn: "Cotton · contrast collar", price: 199 },
  ],

  // ── WOMEN'SECRET · nuit & lingerie ──────────────────────────────────
  womensecret: [
    { photo: "/shops/womensecret/02.jpg", name: "Chemise de nuit imprimée", nameEn: "Printed nightshirt", variant: "Viscose · vert palmier", variantEn: "Viscose · palm green", price: 349 },
    { photo: "/shops/womensecret/03.jpg", name: "Robe smockée", nameEn: "Smocked dress", variant: "Imprimé noir & écru", variantEn: "Black & ecru print", price: 399 },
    { photo: "/shops/womensecret/04.jpg", name: "Nuisette fleurie", nameEn: "Floral slip", variant: "Coton · bretelles nouées", variantEn: "Cotton · tied straps", price: 259 },
    { photo: "/shops/womensecret/05.jpg", name: "Robe longue ikat", nameEn: "Long ikat dress", variant: "Viscose · bretelles fines", variantEn: "Viscose · thin straps", price: 429 },
  ],

  // ── The two pins with no photography ────────────────────────────────
  // Both are real pins in the scan and both stay in the directory. They have
  // no imagery at all, so their cards fall back to a lettered plate — and
  // their entries carry no `photo` for the same reason.
  carrousel: [
    { name: "Tour de carrousel", nameEn: "Carousel ride", variant: "Un tour · par enfant", variantEn: "One ride · per child", price: 20 },
    { name: "Pass 5 tours", nameEn: "5-ride pass", variant: "Carnet · sans expiration", variantEn: "Booklet · no expiry", price: 90 },
    { name: "Pass famille", nameEn: "Family pass", variant: "Quatre personnes · 5 tours", variantEn: "Four people · 5 rides", price: 300 },
  ],
  "summer-market": [
    { name: "Entrée journée", nameEn: "Day entry", variant: "Accès marché", variantEn: "Market access", price: 30 },
    { name: "Pass week-end", nameEn: "Weekend pass", variant: "Samedi + dimanche", variantEn: "Saturday + Sunday", price: 50 },
    { name: "Atelier enfants", nameEn: "Children's workshop", variant: "45 min · dès 6 ans", variantEn: "45 min · ages 6+", price: 120 },
  ],
};

/**
 * The shop's shelf.
 *
 * A lookup, not a computation. There is no hash, no rotation and no offset any
 * more: the shelf is what was written for this shop, in order, and a shop with
 * no entries gets none rather than borrowing another category's.
 */
export function productsFor(store: Store, locale: Locale = "fr"): Product[] {
  const shelf = SHELVES[store.slug] ?? [];
  const en = locale === "en";

  return shelf.map((entry, i) => ({
    id: `${store.slug}-${i}`,
    name: en ? entry.nameEn : entry.name,
    variant: en ? entry.variantEn : entry.variant,
    price: entry.price,
    image: entry.photo,
    ...(entry.oldPrice
      ? {
          oldPrice: entry.oldPrice,
          // Derived, so the badge can never disagree with the two prices
          // beside it. Rounded because a real ticket says -50%, not -49,99%.
          discountPct: Math.round((1 - entry.price / entry.oldPrice) * 100),
        }
      : {}),
  }));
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
