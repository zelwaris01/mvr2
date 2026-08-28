/**
 * The frame that represents each shop in the directory.
 *
 * Not `gallery[0]`, which is what the cards used and which is usually the
 * brand's logo as the pin happened to store it — often tiny. DUO ZOU LU's was
 * 239 × 82, blown up into a card around 450px wide, which is most of why the
 * directory looked pixelated. WOMEN'SECRET's was 389 × 106, SPRINGFIELD's
 * 400 × 400, La Table de Chocorico's 225 × 225.
 *
 * Every image under public/shops was measured and scored on two things: it has
 * to be large enough not to upscale in a card — a real penalty below 1000px
 * wide, a heavy one below 640 — and its aspect should sit near the card's 4:3,
 * measured as a log distance so twice-too-wide and twice-too-tall cost the
 * same. The winner per shop is below, with the size it was chosen at.
 *
 * Three are still modest: ALTI (720 × 677) and SOGNO (720 × 698) are logos
 * with nothing larger behind them, and ROSABELLA's pin carries a single
 * 540 × 810 frame. They are the reason StoreCard fits rather than crops — a
 * logo cropped to 4:3 loses its edges, and none of these can fill a retina
 * card without stretching.
 *
 * To regenerate: measure public/shops/<slug>/* and re-run that scoring. The
 * carrousel and Summer Market carry no photograph at all and are absent on
 * purpose; their cards fall back to a lettered plate.
 */
export const SHOP_HERO: Record<string, string> = {
  alti: "/shops/alti/01.jpg", // 720x677
  chocorico: "/shops/chocorico/06.jpg", // 720x957
  "duo-zou-lu": "/shops/duo-zou-lu/03.jpg", // 1400x934
  electroplanet: "/shops/electroplanet/05.jpg", // 1030x520
  faces: "/shops/faces/01.jpg", // 1400x739
  lnko: "/shops/lnko/02.jpg", // 1147x1147
  "maki-mac": "/shops/maki-mac/02.jpg", // 1400x1399
  "planet-sport": "/shops/planet-sport/01.jpg", // 1400x621
  razana: "/shops/razana/01.jpg", // 1080x1080
  rosabella: "/shops/rosabella/01.jpg", // 540x810
  sogno: "/shops/sogno/01.jpg", // 720x698
  springfield: "/shops/springfield/02.jpg", // 1333x2000
  womensecret: "/shops/womensecret/02.jpg", // 1333x2000
};
