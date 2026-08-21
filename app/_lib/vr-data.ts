import type { VrListing } from "./types";

/**
 * MVR World's own portfolio of virtual visits.
 *
 * Lifted from nafiejalal.wixsite.com/foodandbooking, where these are published
 * as the company's showcase — hotels, restaurants, exhibitions, showrooms,
 * heritage sites. They are NOT part of Anfa Place: the mall is the two scans in
 * `constants.ts`, and these are other spaces entirely, which is why they live
 * in their own section and open in a new tab rather than joining the directory
 * or the quiz.
 *
 * The source page renders them inside Wix sliders, so titles and links sit in
 * separate carousels and cannot be joined automatically. Each pairing below was
 * read off the rendered page — section heading, card title, then the link that
 * card carries — and every space id was checked to resolve before being added.
 *
 * Four ids answer 404 on the thumbnail endpoint (Riad Dar Zouhour, Yamal Acham
 * Arribat, Patrimoine Fossile, Estefan Kitchen). They keep their entry: the
 * visit itself still opens, and the card falls back to a lettered plate rather
 * than showing a broken frame or borrowing another listing's photograph.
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
    slug: "riad-dar-zouhour",
    thumb: null,
    title: "Riad Dar Zouhour",
    subtitle: "Riad Zouhour in VR",
    category: "Hôtellerie",
    spaceId: "bg7RCMtWLk2",
    href: "https://my.matterport.com/show/?m=bg7RCMtWLk2",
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

  // ── RESTAURATION ──
  {
    slug: "yamal-acham-mahaj-riad",
    thumb: "/vr/yamal-acham-mahaj-riad.jpg",
    title: "Yamal Acham — Mahaj Riad",
    subtitle: "Restaurant virtuel",
    category: "Restauration",
    spaceId: "6tCmh7DLEQF",
    href: "https://my.matterport.com/show/?m=6tCmh7DLEQF",
  },
  {
    slug: "yamal-acham-arribat",
    thumb: null,
    title: "Yamal Acham — Arribat Center",
    subtitle: "Virtual tour",
    category: "Restauration",
    spaceId: "NMcmtfAC1cE",
    href: "https://my.matterport.com/show/?m=NMcmtfAC1cE",
  },
  {
    slug: "yamal-acham-agdal",
    thumb: "/vr/yamal-acham-agdal.jpg",
    title: "Yamal Acham — Agdal",
    subtitle: "Restaurant virtuel",
    category: "Restauration",
    spaceId: "H8zBKoLDKTf",
    href: "https://my.matterport.com/show/?m=H8zBKoLDKTf",
  },
  {
    slug: "218-bros",
    thumb: "/vr/218-bros.jpg",
    title: "218 Bros",
    subtitle: "Restaurant virtuel",
    category: "Restauration",
    spaceId: "npKtm5h5QbT",
    href: "https://my.matterport.com/show/?m=npKtm5h5QbT",
  },

  // ── ART, EXPO & EVENT ──
  {
    slug: "passerelles",
    thumb: "/vr/passerelles.jpg",
    title: "Exposition PASSERELLES",
    subtitle: "Par Hassan Echaïr",
    category: "Art & Expo",
    spaceId: "1bXPMHhhfVD",
    href: "https://my.matterport.com/show/?m=1bXPMHhhfVD",
  },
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
    slug: "patrimoine-fossile",
    thumb: null,
    title: "Patrimoine Fossile",
    subtitle: "Exposition virtuelle",
    category: "Art & Expo",
    spaceId: "3AQczouphHZ",
    href: "https://my.matterport.com/show/?m=3AQczouphHZ",
  },
  {
    slug: "futur-media-initiative",
    thumb: "/vr/futur-media-initiative.jpg",
    title: "Futur Media Initiative",
    subtitle: "Sofitel Jardin des Roses",
    category: "Art & Expo",
    spaceId: "ZpjE9DgwV5Y",
    href: "https://my.matterport.com/show/?m=ZpjE9DgwV5Y",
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
    spaceId: "78PSs2GReYn",
    href: "https://my.matterport.com/show/?m=78PSs2GReYn&brand=0",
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
    spaceId: "W7z9wdoscy1",
    href: "https://my.matterport.com/show/?m=W7z9wdoscy1",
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

  // ── RESTAURANTS DU MONDE ──
  {
    slug: "deek-duke",
    thumb: "/vr/deek-duke.jpg",
    title: "Deek Duke",
    subtitle: "Restaurants du Monde",
    category: "Restaurants du Monde",
    spaceId: "TCjD42HTjRo",
    href: "https://my.matterport.com/show?play=1&lang=en-US&m=TCjD42HTjRo",
  },
  {
    slug: "estefan-kitchen",
    thumb: null,
    title: "Estefan Kitchen",
    subtitle: "Restaurants du Monde",
    category: "Restaurants du Monde",
    spaceId: "L6uPXrsdwkK",
    href: "https://my.matterport.com/show?play=1&lang=en-US&m=L6uPXrsdwkK",
  },
  {
    slug: "bonking-hall",
    thumb: "/vr/bonking-hall.jpg",
    title: "Bonking Hall",
    subtitle: "Restaurants du Monde",
    category: "Restaurants du Monde",
    spaceId: "UEpDGP5575W",
    href: "https://my.matterport.com/show?play=1&lang=fr&m=UEpDGP5575W",
  },
  {
    slug: "anaheim-white-house",
    thumb: "/vr/anaheim-white-house.jpg",
    title: "Anaheim White House",
    subtitle: "Restaurants du Monde",
    category: "Restaurants du Monde",
    spaceId: "H3MjxnRLTpW",
    href: "https://my.matterport.com/show?play=1&lang=en-US&m=H3MjxnRLTpW",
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
