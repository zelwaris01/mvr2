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
 * Two survivors are mis-titled here relative to the host, and are left alone
 * pending a decision: `hilton-limousine` (6WKPhjeNSbR) is "Hilton Car -
 * Showroom" and `miro-home` (5HDVxQ6cE6C) is "Hilton Car - Hangar Rabat".
 * Both resolve, so nothing is broken; the labels came from pairing titles and
 * links across two separate Wix carousels, which is exactly the step that can
 * mis-pair.
 */
export const VR_LISTINGS: VrListing[] = [
  // ── HOSPITALITY ──
  {
    slug: "gardenia-hotel",
    thumb: "/vr/gardenia-hotel.jpg",
    title: "Gardenia Hôtel",
    subtitle: "Hôtel in VR",
    category: "Hôtellerie",
    spaceId: "vu5QmahMTG9",
    href: "https://my.matterport.com/show?1=&lang=fr&m=vu5QmahMTG9",
  },
  {
    slug: "gardenia-meeting-room",
    thumb: "/vr/gardenia-meeting-room.jpg",
    title: "Gardenia Hôtel",
    subtitle: "Meeting-room in VR",
    category: "Hôtellerie",
    spaceId: "jTuDnymtoB3",
    href: "https://my.matterport.com/show?m=jTuDnymtoB3",
  },
  {
    slug: "gite-paradis",
    thumb: "/vr/gite-paradis.jpg",
    title: "Gîte Paradis Aït Bougmez",
    subtitle: "Gîte Paradis in VR",
    category: "Hôtellerie",
    spaceId: "JEQiQaGFWw4",
    href: "https://my.matterport.com/show?&lang=en-US&m=JEQiQaGFWw4",
  },
  {
    slug: "riad-dar-zouhour",
    thumb: "/vr/riad-dar-zouhour.jpg",
    title: "Riad Dar Zouhour",
    subtitle: "Riad in VR",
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
    category: "Art & Expo",
    spaceId: "DchDb4UBZge",
    href: "https://my.matterport.com/show/?&lang=fr&m=DchDb4UBZge",
  },
  {
    slug: "futur-media-initiative",
    thumb: "/vr/futur-media-initiative.jpg",
    title: "Futur Media Initiative",
    subtitle: "Sofitel Jardin des Roses",
    category: "Art & Expo",
    spaceId: "KYE264e3sBL",
    href: "https://my.matterport.com/show/?m=KYE264e3sBL",
  },

  // ── SHOWROOM & RETAIL ──
  {
    slug: "hilton-limousine",
    thumb: "/vr/hilton-limousine.jpg",
    title: "Hilton Limousine Service",
    subtitle: "Showroom virtuel",
    category: "Showroom",
    spaceId: "6WKPhjeNSbR",
    href: "https://my.matterport.com/show/?m=6WKPhjeNSbR",
  },
  {
    slug: "hilton-car",
    thumb: "/vr/hilton-car.jpg",
    title: "Hilton Car",
    subtitle: "Showroom",
    category: "Showroom",
    spaceId: "WcCZVDjGXat",
    href: "https://my.matterport.com/show/?m=WcCZVDjGXat&brand=0",
  },
  {
    slug: "miro-home",
    thumb: "/vr/miro-home.jpg",
    title: "Miro Home",
    subtitle: "Virtual showroom",
    category: "Showroom",
    spaceId: "5HDVxQ6cE6C",
    href: "https://my.matterport.com/show/?m=5HDVxQ6cE6C",
  },

  // ── IMMOBILIER ──
  {
    slug: "immobilier-haut-standing",
    thumb: "/vr/immobilier-haut-standing.jpg",
    title: "Immobilier Haut Standing",
    subtitle: "Visite virtuelle",
    category: "Immobilier",
    spaceId: "SjiDCJHiToi",
    href: "https://my.matterport.com/show?1&lang=fr&m=SjiDCJHiToi",
  },
  {
    slug: "salon-immobilier",
    thumb: "/vr/salon-immobilier.jpg",
    title: "Salon d'Exposition Immobilière",
    subtitle: "Expo in VR",
    category: "Immobilier",
    spaceId: "U7oPDbWHY4B",
    href: "https://my.matterport.com/show?1&lang=fr&m=U7oPDbWHY4B",
  },

  // ── CULTURE MAROCAINE ──
  {
    slug: "souk-patrimoine",
    thumb: "/vr/souk-patrimoine.jpg",
    title: "Souk & Artisanat",
    subtitle: "Patrimoine marocain",
    category: "Patrimoine",
    spaceId: "RPJQMpEQBUm",
    href: "https://my.matterport.com/show/?m=RPJQMpEQBUm",
  },
  {
    slug: "mosquee-badr",
    thumb: "/vr/mosquee-badr.jpg",
    title: "Mosquée Badr",
    subtitle: "Mosquée virtuelle",
    category: "Patrimoine",
    spaceId: "RBE27na67vF",
    href: "https://my.matterport.com/show?1&lang=fr&m=RBE27na67vF",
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
  ({ slug, title, subtitle, category, thumb, spaceId }) => ({
    slug,
    title,
    subtitle,
    category,
    thumb,
    spaceId,
  }),
);
