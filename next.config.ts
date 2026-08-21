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
const nextConfig: NextConfig = {};

export default nextConfig;
