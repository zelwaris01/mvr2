import type { Store } from "./types";

/**
 * The mall's shops, as the Matterport scans actually carry them.
 *
 * NOT hand-written brand copy. Every entry corresponds to a pin present in one
 * of the two models, and the photography and links are the pin's own
 * attachments and calls to action, read out of the model through the Showcase
 * SDK. There is no stock photography and no invented price.
 *
 * There was a `tagId` field here, documented as the pin each entry came from
 * and as the source of truth for the roster. All fifteen held the literal
 * string "undefined" — the extraction wrote `String(undefined)` and nobody
 * noticed, because nothing ever rendered it. A field that claims to be
 * provenance and carries none is worse than no field, so it is gone. If the
 * real pin ids are wanted, they have to come from a fresh probe.
 *
 * The photographs are SELF-HOSTED under public/shops, and they have to be.
 * Matterport serves attachments from a signed CDN URL whose `?t=` parameter is
 * a short-lived signature, not a cache stamp: the URLs this file first shipped
 * with answered 200 when they were written and 410 Gone about an hour later,
 * so every photo in the app broke at once. Anything read from the SDK has to be
 * copied at that moment or it is worthless. See tools/ in the commit history
 * for the probe and the download step.
 *
 * The previous catalogue (ZARA, FLO, GUESS, BIRKENSTOCK, MANGO, SEPHORA, Nike,
 * PAUL) was placeholder fiction — none of those eight is pinned in either scan.
 *
 * `description` and `category` are the only authored fields, and they stay
 * deliberately thin. Where the trade is evident — from the brand's own domain,
 * or from the pin's label — it is stated. Where it is not (RAZANA, LNKO,
 * DUO ZOU LU, ROSABELLA, ALTI) the entry says where the shop is and where to
 * buy, and claims nothing about what it sells.
 *
 * To refresh: re-run the probe, download the attachments immediately, drop them
 * in public/shops/<slug>/ and regenerate. Order is alphabetical.
 */
export const STORES: Store[] = [
  {
    slug: "alti",
    name: "ALTI",    level: "N1",
    category: "Alimentation",
    description:
      "Enseigne du premier étage. Commande en ligne sur annakhil.alti.ma.",
    descriptionEn:
      "First-floor store. Order online at annakhil.alti.ma.",
    gallery: [
      "/shops/alti/01.jpg",
      "/shops/alti/02.jpg",
      "/shops/alti/03.jpg",
      "/shops/alti/04.jpg",
      "/shops/alti/05.jpg",
      "/shops/alti/06.jpg",
      "/shops/alti/07.jpg",
    ],
    links: [
      { label: "Commandez en ligne", href: "https://annakhil.alti.ma/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPNTY3MDY3MzQzMzUyNDI3AAGnvXXgEkyvtmcCTohcQjb5ElsHYG8j-jFJeqqxWt1IQ-CnQ3eERMOQ8vyX_Bk_aem_JvSHgAmoRh7aPBacg6SpUA" },
    ],
  },
  {
    slug: "duo-zou-lu",
    name: "DUO ZOU LU",    level: "N0",
    category: "Boutique",
    description:
      "Enseigne du rez-de-chaussée. Boutique en ligne sur duozoulu.ma.",
    descriptionEn:
      "Ground-floor store. Shop online at duozoulu.ma.",
    gallery: [
      "/shops/duo-zou-lu/01.jpg",
      "/shops/duo-zou-lu/02.jpg",
      "/shops/duo-zou-lu/03.jpg",
      "/shops/duo-zou-lu/04.jpg",
      "/shops/duo-zou-lu/05.jpg",
    ],
    links: [
      { label: "Acheter en ligne", href: "https://www.duozoulu.ma/" },
    ],
  },
  {
    slug: "electroplanet",
    name: "ELECTROPLANET",    level: "N0",
    category: "Électronique",
    description:
      "Électroménager et électronique grand public. Sa fiche dans le mall propose l'achat en ligne et un chèque cadeau à offrir.",
    descriptionEn:
      "Home appliances and consumer electronics. Its mall listing offers online purchase and a gift voucher.",
    gallery: [
      "/shops/electroplanet/01.jpg",
      "/shops/electroplanet/02.jpg",
      "/shops/electroplanet/03.png",
      "/shops/electroplanet/04.png",
      "/shops/electroplanet/05.jpg",
      "/shops/electroplanet/06.png",
      "/shops/electroplanet/07.png",
      "/shops/electroplanet/08.png",
    ],
    links: [
      { label: "Offrez un Chèque Cadeau", href: "https://bondigit.electroplanet.ma/" },
      { label: "Acheter en ligne", href: "https://www.electroplanet.ma/" },
    ],
  },
  {
    slug: "faces",
    name: "FACES",    level: "N0",
    category: "Beauté",
    description:
      "Beauté et cosmétiques, avec achat en ligne depuis sa fiche.",
    descriptionEn:
      "Beauty and cosmetics, with online purchase from its listing.",
    gallery: [
      "/shops/faces/01.jpg",
      "/shops/faces/02.jpg",
      "/shops/faces/03.jpg",
      "/shops/faces/04.jpg",
    ],
    links: [
      { label: "Acheter en ligne", href: "https://facesbeauty.ma/" },
    ],
  },
  {
    slug: "chocorico",
    name: "La Table de Chocorico",    level: "N1",
    category: "Alimentation",
    description:
      "Restauration au premier étage.",
    descriptionEn:
      "Dining on the first floor.",
    gallery: [
      "/shops/chocorico/01.jpg",
      "/shops/chocorico/02.jpg",
      "/shops/chocorico/03.jpg",
      "/shops/chocorico/04.jpg",
      "/shops/chocorico/05.jpg",
      "/shops/chocorico/06.jpg",
      "/shops/chocorico/07.jpg",
      "/shops/chocorico/08.jpg",
      "/shops/chocorico/09.jpg",
      "/shops/chocorico/10.jpg",
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/chocorico_officiel?igsh=MXB0YjJrdW5sanUweA==" },
    ],
  },
  {
    slug: "carrousel",
    name: "LES UNIVERS DU CARROUSEL",    level: "N0",
    category: "Animation",
    description:
      "Espace d'animation du mall. Sa fiche porte l'une des questions du parcours.",
    descriptionEn:
      "The mall's entertainment space. Its listing carries one of the trail's questions.",
    gallery: [
      // aucune photo sur ce pin
    ],
    links: [
      // In-app path, not the host URL. These two are the only shop links that
      // point at a mall level rather than a brand site, and stores-data ships
      // to the browser (both store pages are client components), so a full
      // showcase URL here would put the scan host in the JS bundle. Original:
      // show/?m=KtAJAdsWjyU&ss=15&sr=.12,-1 — the sweep and rotation are kept.
      { label: "Questions Food", href: "/visite/KtAJAdsWjyU?ss=15&sr=.12%2C-1" },
    ],
  },
  {
    slug: "lnko",
    name: "LNKO",    level: "N0",
    category: "Boutique",
    description:
      "Enseigne du rez-de-chaussée. Boutique en ligne sur lnkobrand.com.",
    descriptionEn:
      "Ground-floor store. Shop online at lnkobrand.com.",
    gallery: [
      "/shops/lnko/01.jpg",
      "/shops/lnko/02.jpg",
      "/shops/lnko/03.jpg",
      "/shops/lnko/04.jpg",
      "/shops/lnko/05.jpg",
      "/shops/lnko/06.jpg",
    ],
    links: [
      { label: "Acheter en ligne", href: "https://lnkobrand.com/" },
    ],
  },
  {
    slug: "maki-mac",
    name: "MAKI MAC",    level: "N1",
    category: "Alimentation",
    description:
      "Restauration au premier étage. Commandes au 05375-80993.",
    descriptionEn:
      "Dining on the first floor. Orders on 05375-80993.",
    gallery: [
      "/shops/maki-mac/01.jpg",
      "/shops/maki-mac/02.jpg",
      "/shops/maki-mac/03.jpg",
      "/shops/maki-mac/04.jpg",
      "/shops/maki-mac/05.jpg",
      "/shops/maki-mac/06.jpg",
      "/shops/maki-mac/07.jpg",
      "/shops/maki-mac/08.jpg",
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/makimacofficiel/?hl=fr" },
      { label: "Facebook", href: "https://www.facebook.com/Benbrahimevents/?locale=fr_FR" },
    ],
  },
  {
    slug: "planet-sport",
    name: "PLANET SPORT",    level: "N0",
    category: "Sport",
    description:
      "Articles et équipements de sport, avec achat en ligne depuis sa fiche.",
    descriptionEn:
      "Sports goods and equipment, with online purchase from its listing.",
    gallery: [
      "/shops/planet-sport/01.jpg",
      "/shops/planet-sport/02.png",
      "/shops/planet-sport/03.png",
      "/shops/planet-sport/04.png",
      "/shops/planet-sport/05.png",
    ],
    links: [
      { label: "Acheter en ligne", href: "https://planetsport.ma/" },
    ],
  },
  {
    slug: "razana",
    name: "RAZANA",    level: "N0",
    category: "Boutique",
    description:
      "Enseigne du rez-de-chaussée. Sa collection été 2026 est en ligne sur razana.com.",
    descriptionEn:
      "Ground-floor store. Its summer 2026 collection is online at razana.com.",
    gallery: [
      "/shops/razana/01.jpg",
      "/shops/razana/02.jpg",
      "/shops/razana/03.jpg",
      "/shops/razana/04.jpg",
      "/shops/razana/05.jpg",
      "/shops/razana/06.jpg",
      "/shops/razana/07.jpg",
    ],
    links: [
      { label: "Acheter en ligne", href: "https://razana.com/collections/collection-ete-2026" },
    ],
  },
  {
    slug: "rosabella",
    name: "ROSABELLA",    level: "N0",
    category: "Lingerie",
    description:
      "Enseigne du rez-de-chaussée. Boutique en ligne sur rosabella.ma.",
    descriptionEn:
      "Ground-floor store. Shop online at rosabella.ma.",
    gallery: [
      "/shops/rosabella/01.jpg",
    ],
    links: [
      { label: "Achat en ligne", href: "https://rosabella.ma/" },
    ],
  },
  {
    slug: "sogno",
    name: "SOGNO",    level: "N1",
    category: "Alimentation",
    description:
      "Tiramisu et café, au premier étage.",
    descriptionEn:
      "Tiramisù and coffee, on the first floor.",
    gallery: [
      "/shops/sogno/01.jpg",
      "/shops/sogno/02.jpg",
      "/shops/sogno/03.jpg",
      "/shops/sogno/04.jpg",
      "/shops/sogno/05.jpg",
      "/shops/sogno/06.jpg",
      "/shops/sogno/07.jpg",
      "/shops/sogno/08.jpg",
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/sogno.ma/?hl=fr" },
    ],
  },
  {
    slug: "springfield",
    name: "SPRINGFIELD",    level: "N0",
    category: "Mode",
    description:
      "Prêt-à-porter espagnol, distribué au Maroc par Vogue Retail Shop.",
    descriptionEn:
      "Spanish ready-to-wear, distributed in Morocco by Vogue Retail Shop.",
    gallery: [
      "/shops/springfield/01.jpg",
      "/shops/springfield/02.jpg",
      "/shops/springfield/03.jpg",
      "/shops/springfield/04.jpg",
      "/shops/springfield/05.jpg",
      "/shops/springfield/06.jpg",
      "/shops/springfield/07.jpg",
    ],
    links: [
      { label: "Achat en ligne", href: "https://www.vogueretailshop.ma/categorie-produit/springfield/" },
    ],
  },
  {
    slug: "summer-market",
    name: "SUMMER MARKET",    level: "N1",
    category: "Événement",
    description:
      "Animation saisonnière du premier étage. Sa fiche renvoie au rez-de-chaussée.",
    descriptionEn:
      "Seasonal event on the first floor. Its listing points to the ground floor.",
    gallery: [
      // aucune photo sur ce pin
    ],
    links: [
      // In-app path — see the note on Questions Food above.
      { label: "SUMMER MARKET", href: "/visite/dDRtFhAbS72" },
    ],
  },
  {
    slug: "womensecret",
    name: "WOMEN'SECRET",    level: "N0",
    category: "Lingerie",
    description:
      "Lingerie et vêtements de nuit, distribués au Maroc par Vogue Retail Shop.",
    descriptionEn:
      "Lingerie and nightwear, distributed in Morocco by Vogue Retail Shop.",
    gallery: [
      "/shops/womensecret/01.png",
      "/shops/womensecret/02.jpg",
      "/shops/womensecret/03.jpg",
      "/shops/womensecret/04.jpg",
      "/shops/womensecret/05.jpg",
    ],
    links: [
      { label: "Achat en ligne", href: "https://www.vogueretailshop.ma/categorie-produit/women-secret/" },
    ],
  },
];
