/**
 * A 3D visit, framed.
 *
 * Every embed in the app goes through here, because every embed needs the
 * same two things and neither is optional.
 *
 * The first is the mask. The player is asked for `brand=0` and still paints
 * its own logo into the top-left corner — that parameter is a request, not a
 * guarantee, and on a free space it is ignored. The whole point of serving
 * the visits from this domain is that the reader is never handed someone
 * else's brand, so the top band is covered. It is `pointer-events-none`, so
 * the frame underneath still takes every drag and click; it only occludes.
 *
 * The second is the sandbox. A WebGL player needs `allow-scripts` and
 * `allow-same-origin`. It also needs `allow-popups`, which was left out at
 * first on the reasoning that a frame has no business opening tabs — except
 * the tags pinned inside a scan are links, and a room-service menu or a shop's
 * site is the whole reason a tag exists. Without it those buttons are dead on
 * click, silently, with nothing in the console to say why.
 *
 * `allow-popups-to-escape-sandbox` comes with it: a popup opened from a
 * sandboxed frame inherits the sandbox otherwise, so the page would open and
 * then fail to run its own scripts. The trade is real but small — these are
 * our own spaces, and the alternative is tags that do nothing.
 *
 * `overlay` is drawn above the mask, which is what makes the mask worth
 * having twice over: the band that hides the logo is also the only place on
 * the frame where a control can sit and still be legible over whatever the
 * camera happens to be looking at.
 *
 * No hooks and no data imports, so a server route and a client component can
 * both render it. It never learns the scan host — `src` arrives built.
 */
export function VrFrame({
  src,
  title,
  overlay,
  className = "",
  loading = "lazy",
}: {
  /** The prepared embed address, already checked and stripped of branding. */
  src: string;
  title: string;
  /** Controls drawn over the frame, inside the masked band. */
  overlay?: React.ReactNode;
  /** Sizing for the frame. The iframe fills whatever this makes. */
  className?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className={`relative overflow-hidden bg-surface-1 ${className}`}>
      <iframe
        src={src}
        title={title}
        allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        loading={loading}
        className="absolute inset-0 w-full h-full border-0"
      />

      <div aria-hidden className="vr-mask" />

      {overlay}
    </div>
  );
}
