import type { NextConfig } from "next";

/**
 * No `images.remotePatterns`, deliberately.
 *
 * Every photograph the app renders is served from public/: the shop galleries
 * under public/shops, the virtual-visit thumbnails under public/vr. Matterport's
 * attachment URLs are signed and expire within the hour — the catalogue shipped
 * with 81 of them once and they all answered 410 Gone the same evening — and its
 * thumbnail endpoint 404s for four spaces, which cost four failed requests per
 * page load. Both are copied in at build time instead.
 *
 * The only Matterport traffic left at runtime is the tour iframe itself.
 */
const nextConfig: NextConfig = {
  images: {
    /**
     * Next 16 requires this list, and defaults it to `[75]` alone — any other
     * `quality` is silently coerced to the nearest allowed value. The shop
     * heroes are fitted whole inside their cards rather than cropped, so the
     * subject is on show at close to its full size and 75 was visibly soft on
     * a retina panel. 90 is for those; 75 stays the default everywhere else,
     * including the blurred backdrops, which are requested at 48px wide and
     * would gain nothing from it.
     */
    qualities: [75, 90],
  },
};

export default nextConfig;
