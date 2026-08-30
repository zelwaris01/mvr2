import type { VrCardListing, VrListing } from "./types";

/**
 * MVR World's own portfolio of virtual visits.
 *
 * Lifted from nafiejalal.wixsite.com/foodandbooking, where these are published
 * as the company's showcase — hotels, restaurants, exhibitions, showrooms,
 * heritage sites. They are NOT part of Arribat Center: the mall is the two scans in
 * `constants.ts`, and these are other spaces entirely, which is why they live
 * in their own section and open in a new tab rather than joining the
 * directory.
 *
 * The source page renders them inside Wix sliders, so titles and links sit in
 * separate carousels and cannot be joined automatically. Each pairing below was
 * read off the rendered page — section heading, card title, then the link that
 * card carries — and every space id was checked to resolve before being added.
 *
 * Four spaces are gone and are no longer listed: Riad Dar Zouhour, Yamal Acham
 * Arribat, Patrimoine Fossile and Estefan Kitchen. Each was re-probed and every
 * one answers the generic "Matterport 3D Showcase" shell with Not Found — the
 * model is deleted, not just its thumbnail, so the card could only ever have
 * sent a visitor to an empty page. They were also the only four entries without
 * a thumbnail, which is why every listing below now carries one.
 *
 * The Restaurants du Monde trio — Deek Duke, Bonking Hall and Anaheim White
 * House — was dropped on request. Their scans still resolve; they were simply
 * cut from the portfolio, so public/vr still holds their three thumbnails.
 *
 * ── The account move ──
 *
 * The MVR World Matterport account changed, and with it some of the space
 * ids. Five were supplied and swapped in: the two mall levels (in
 * `constants.ts`), Futur Media Initiative, Souk & Artisanat and Hilton Car.
 * Riad Dar Zouhour came back — it was one of the four deleted above and now
 * resolves under a new id, so it is listed again with a fresh thumbnail.
 *
 * Every remaining id was then re-probed against the host, and four more had
 * died in the move: Yamal Acham Mahaj Riad, Yamal Acham Agdal, 218 Bros and
 * Exposition PASSERELLES all answer the bare "Matterport 3D Showcase" shell.
 * They are removed on the same reasoning as the original four — a card that
 * can only reach an empty page is worse than no card. That emptied the
 * Restauration category completely, which is why the home page no longer
 * offers restaurants in its list of what the portfolio holds.
 *
 * ── Titles taken from the host ──
 *
 * The Wix pairing was wrong in more than the two places first spotted. Every
 * surviving id was opened and its own title read off, and five entries were
 * renamed to match the space they actually point at:
 *
 *   hilton-limousine         → hilton-car-showroom    "Hilton Car - Showroom"
 *   hilton-car               → hilton-car-agdal       "Hilton Car Agdal"
 *   miro-home                → hilton-car-hangar      "Hilton Car - Hangar Rabat"
 *   immobilier-haut-standing → aquarelles-residences  "Aquarelles Residences"
 *   souk-patrimoine          → souk-es-sabbate        "Souk Es Sabbate - Rabat"
 *
 * "Miro Home" was the clearest mis-pairing: 5HDVxQ6cE6C is a yard of
 * Mercedes saloons and vans, which is a Hilton Car hangar and nothing like a
 * home showroom. Three of the thirteen are Hilton Car spaces; the portfolio
 * simply has three of them, and pretending otherwise was the bug.
 *
 * Because the slugs moved and five ids had changed, every thumbnail was
 * re-fetched from its current space rather than renamed — a renamed file
 * would still have been a picture of whatever the old id pointed at. All
 * thirteen now come from the id sitting next to them, and public/vr holds
 * exactly those thirteen files: the seven belonging to dropped or dead
 * listings were deleted with them.
 */
export const VR_LISTINGS: VrListing[] = [
  // ── HOSPITALITY ──
  {
    slug: "gardenia-hotel",
    thumb: "/vr/gardenia-hotel.jpg",
    title: "Gardenia Boutique & Hôtel",
    subtitle: "Hôtel in VR",
    subtitleEn: "Hotel in VR",
    category: "Hôtellerie",
    spaceId: "vu5QmahMTG9",
    href: "https://my.matterport.com/show/?m=vu5QmahMTG9",
  },
  {
    slug: "gardenia-meeting-room",
    thumb: "/vr/gardenia-meeting-room.jpg",
    title: "Meeting Room Gardenia",
    subtitle: "Salle de réunion in VR",
    subtitleEn: "Meeting room in VR",
    category: "Hôtellerie",
    spaceId: "jTuDnymtoB3",
    href: "https://my.matterport.com/show/?m=jTuDnymtoB3",
  },
  {
    slug: "gite-paradis",
    thumb: "/vr/gite-paradis.jpg",
    title: "Gîte Paradis Aït Bouguemaz",
    subtitle: "Happy Valley in VR",
    subtitleEn: "Happy Valley in VR",
    category: "Hôtellerie",
    spaceId: "JEQiQaGFWw4",
    href: "https://my.matterport.com/show/?m=JEQiQaGFWw4",
  },
  {
    slug: "riad-dar-zouhour",
    thumb: "/vr/riad-dar-zouhour.jpg",
    title: "Riad Dar Zouhour",
    subtitle: "Riad in VR",
    subtitleEn: "Riad in VR",
    category: "Hôtellerie",
    spaceId: "yM9LAvTsCuR",
    href: "https://my.matterport.com/show/?m=yM9LAvTsCuR",
  },

  // ── ART, EXPO & EVENT ──
  {
    slug: "musee-mohammed-vi",
    thumb: "/vr/musee-mohammed-vi.jpg",
    title: "Musée Mohammed VI",
    subtitle: "Art moderne et contemporain",
    subtitleEn: "Modern & contemporary art",
    category: "Art & Expo",
    spaceId: "DchDb4UBZge",
    href: "https://my.matterport.com/show/?m=DchDb4UBZge",
  },
  {
    slug: "future-media-initiative",
    thumb: "/vr/future-media-initiative.jpg",
    title: "Future Media Initiative",
    subtitle: "Sofitel Jardin des Roses",
    subtitleEn: "Sofitel Jardin des Roses",
    category: "Art & Expo",
    spaceId: "KYE264e3sBL",
    href: "https://my.matterport.com/show/?m=KYE264e3sBL",
  },

  // ── SHOWROOM & RETAIL ──
  {
    slug: "hilton-car-agdal",
    thumb: "/vr/hilton-car-agdal.jpg",
    title: "Hilton Car Agdal",
    subtitle: "Showroom virtuel",
    subtitleEn: "Virtual showroom",
    category: "Showroom",
    spaceId: "WcCZVDjGXat",
    href: "https://my.matterport.com/show/?m=WcCZVDjGXat",
  },
  {
    slug: "hilton-car-showroom",
    thumb: "/vr/hilton-car-showroom.jpg",
    title: "Hilton Car — Showroom",
    subtitle: "Showroom virtuel",
    subtitleEn: "Virtual showroom",
    category: "Showroom",
    spaceId: "6WKPhjeNSbR",
    href: "https://my.matterport.com/show/?m=6WKPhjeNSbR",
  },
  {
    slug: "hilton-car-hangar",
    thumb: "/vr/hilton-car-hangar.jpg",
    title: "Hilton Car — Hangar Rabat",
    subtitle: "Hangar in VR",
    subtitleEn: "Hangar in VR",
    category: "Showroom",
    spaceId: "5HDVxQ6cE6C",
    href: "https://my.matterport.com/show/?m=5HDVxQ6cE6C",
  },

  // ── IMMOBILIER ──
  {
    slug: "aquarelles-residences",
    thumb: "/vr/aquarelles-residences.jpg",
    title: "Aquarelles Residences",
    subtitle: "Immobilier haut standing",
    subtitleEn: "Premium real estate",
    category: "Immobilier",
    spaceId: "SjiDCJHiToi",
    href: "https://my.matterport.com/show/?m=SjiDCJHiToi",
  },
  {
    slug: "salon-immo",
    thumb: "/vr/salon-immo.jpg",
    title: "Salon Immo",
    subtitle: "Expo in VR",
    subtitleEn: "Expo in VR",
    category: "Immobilier",
    spaceId: "U7oPDbWHY4B",
    href: "https://my.matterport.com/show/?m=U7oPDbWHY4B",
  },

  // ── CULTURE MAROCAINE ──
  {
    slug: "souk-es-sabbate",
    thumb: "/vr/souk-es-sabbate.jpg",
    title: "Souk Es Sabbate",
    subtitle: "Patrimoine marocain",
    subtitleEn: "Moroccan heritage",
    category: "Patrimoine Culturel",
    spaceId: "RPJQMpEQBUm",
    href: "https://my.matterport.com/show/?m=RPJQMpEQBUm",
  },
  {
    slug: "mosquee-badr",
    thumb: "/vr/mosquee-badr.jpg",
    title: "Mosquée Badr",
    subtitle: "Mosquée virtuelle",
    subtitleEn: "Virtual mosque",
    category: "Patrimoine Culturel",
    spaceId: "RBE27na67vF",
    href: "https://my.matterport.com/show/?m=RBE27na67vF",
  },
];

/**
 * Refreshing the thumbnails.
 *
 * They are copies, taken from
 * `my.matterport.com/api/v1/player/models/<spaceId>/thumb?width=1000` and
 * written to public/vr/<slug>.jpg. That endpoint is keyed by space id and does
 * not expire the way attachment URLs do, so it is safe to re-run — but it is
 * fetched at build time, not at render time, because four of the spaces answer
 * 404 and those failures were costing every visitor four dead requests against
 * the browser's six-connection budget.
 *
 * To refresh: re-download into public/vr and set `thumb` for anything that
 * gained or lost a file.
 */

/**
 * The listings as the cards receive them — every field except `href`.
 *
 * See VrCardListing: this exists so the showcase URLs stay on the server
 * rather than being serialised into the page as client-component props.
 */
export const VR_CARDS: VrCardListing[] = VR_LISTINGS.map(
  ({ slug, title, subtitle, subtitleEn, category, thumb, spaceId }) => ({
    slug,
    title,
    subtitle,
    subtitleEn,
    category,
    thumb,
    spaceId,
  }),
);

/**
 * The portfolio split into one shelf per category.
 *
 * The section used to be a single 13-up grid, which flattened five different
 * kinds of space — hotels, exhibitions, showrooms, property, heritage — into
 * one undifferentiated wall of thumbnails. A reader looking for a riad had to
 * read all thirteen captions to find it.
 *
 * Order is first appearance in VR_LISTINGS, not alphabetical, so the sections
 * arrive in the order the file already groups them in: Hôtellerie, Art & Expo,
 * Showroom, Immobilier, Patrimoine Culturel. Derived, so adding a listing to a
 * section above puts it in the right shelf with nothing else to change.
 */
export const VR_SHELVES: { category: string; listings: VrCardListing[] }[] =
  VR_CARDS.reduce<{ category: string; listings: VrCardListing[] }[]>(
    (shelves, listing) => {
      const shelf = shelves.find((s) => s.category === listing.category);
      if (shelf) shelf.listings.push(listing);
      else shelves.push({ category: listing.category, listings: [listing] });
      return shelves;
    },
    [],
  );
