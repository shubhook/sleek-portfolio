"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback } from "react";

function markLoaded(img: HTMLImageElement) {
  img.dataset.loaded = "";
}

/** next/image that fades in once loaded (globals.css `.fade-image`) instead of painting in. */
export function FadeImage({ alt, className, onLoad, ...props }: ImageProps) {
  // An image can finish loading before React hydrates and attaches onLoad, so check on mount too.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) markLoaded(img);
  }, []);

  return (
    <Image
      {...props}
      alt={alt}
      ref={ref}
      className={className ? `fade-image ${className}` : "fade-image"}
      onLoad={(event) => {
        markLoaded(event.currentTarget);
        onLoad?.(event);
      }}
    />
  );
}
