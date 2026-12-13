"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type ReactNode } from "react";

/** Imagem remota; se não existir, mostra o `fallback`. */
export function Art({
  src,
  className = "",
  fit = "object-cover",
  fallback = null,
}: {
  src?: string;
  className?: string;
  fit?: string;
  fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState<string>();
  if (!src || failed === src) return fallback;
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      // o erro pode acontecer antes da hidratação
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0 && img.currentSrc) setFailed(src);
      }}
      onError={() => setFailed(src)}
      className={`absolute inset-0 size-full ${fit} ${className}`}
    />
  );
}
