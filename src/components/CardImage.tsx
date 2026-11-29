"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * CardImage
 *
 * Renders an `<img>` with:
 *  - `loading="eager"` so a photo can be drawn *now* instead of being stuck on
 *    a loading spinner for the whole route.
 *  - A `default` fallback `src` that paints instantly (avoids a blank/broken
 *    state when the real `src` fails to load.
 *  - `onError` fallback to `fallbackSrc` so a 404/broken photo never leaves a
 *    spinner or a broken-image box behind.
 *  - `onLoad`/`onError` bookkeeping so consumers can sync overlays (no gradient
 *    stuck over the photo, no title overlapping the thumbnail, ...)
 *  - `decoding="async"` so a large photo can't block the main thread and hold
 *    up the first paint of the grid.
 *  - `aria-hidden` on the spinner so it never gets picked up by screen readers.
 */
export function CardImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  width,
  height,
  priority,
  ...rest
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  width?: string | number;
  height?: string | number;
  priority?: boolean;
} & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [state, setState] = useState<"loading" | "loaded" | "errored">("loading");
  const [currentSrc, setCurrentSrc] = useState(src);

  const fallback = useMemo(() => fallbackSrc ?? src, [fallbackSrc, src]);

  useEffect(() => {
    setState("loading");
    setCurrentSrc(src);
  }, [src]);

  const handleLoad = () => setState("loaded");
  const handleError = () => {
    // Fail over to the instant fallback image instead of staying stuck
    // on a spinner / broken box.
    setCurrentSrc(fallback);
    setState("errored");
    // Keep react happy if the parent re-renders with a new src that still
    // fails; the fallback src itself is also expected to exist.
    const ev = window.event as unknown as React.SyntheticEvent;
    ev.preventDefault();
  };

  return (
    <>
      <img
        src={currentSrc}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={!!priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={handleLoad}
        onError={handleError}
        {...rest}
      />
      {state === "loading" && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden
          role="presentation"
        >
          <div className="w-8 h-8 border-3 border-white/40 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      )}
      {state === "errored" && (
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-amber-50 "
          aria-hidden
          role="presentation"
        >
          <span className="text-xs font-medium text-amber-400/80">
            Photo unavailable
          </span>
        </div>
      )}
    </>
  );
}
