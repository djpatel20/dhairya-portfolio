"use client";

import React, { useState } from "react";

export function PixelCat() {
  const [awake, setAwake] = useState(false);

  return (
    <button
      type="button"
      role="button"
      aria-label="Pixel art cat"
      title={awake ? "Click to let the cat sleep" : "Click to wake the cat"}
      onClick={() => setAwake((v) => !v)}
      className="relative flex size-20 items-center justify-center rounded-md transition-transform active:scale-95 cursor-pointer select-none"
    >
      {!awake && (
        <span className="animate-zzz pointer-events-none absolute top-1 right-2 font-pixel text-[11px] text-muted-foreground">
          zz
        </span>
      )}

      {awake ? (
        /* Awake sitting pixel cat with heterochromia eyes */
        <svg
          viewBox="0 0 24 24"
          className="size-16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Ears */}
          <rect x="6" y="3" width="2" height="2" fill="#fafafa" />
          <rect x="7" y="4" width="1" height="1" fill="#f472b6" />
          <rect x="14" y="3" width="2" height="2" fill="#fafafa" />
          <rect x="14" y="4" width="1" height="1" fill="#f472b6" />
          {/* Head */}
          <rect x="6" y="5" width="10" height="6" fill="#fafafa" />
          {/* Outline top */}
          <rect x="7" y="2" width="1" height="1" fill="#27272a" />
          <rect x="14" y="2" width="1" height="1" fill="#27272a" />
          {/* Eyes (heterochromia: blue & green) */}
          <rect x="8" y="7" width="2" height="2" fill="#38bdf8" />
          <rect x="12" y="7" width="2" height="2" fill="#34d399" />
          {/* Nose */}
          <rect x="10" y="9" width="2" height="1" fill="#f472b6" />
          {/* Body */}
          <rect x="7" y="11" width="8" height="7" fill="#fafafa" />
          <rect x="8" y="18" width="2" height="2" fill="#e4e4e7" />
          <rect x="12" y="18" width="2" height="2" fill="#e4e4e7" />
          {/* Tail curled up */}
          <rect x="15" y="15" width="3" height="2" fill="#fafafa" />
          <rect x="17" y="12" width="2" height="3" fill="#fafafa" />
          {/* Collar */}
          <rect x="7" y="11" width="8" height="1" fill="#3080ff" />
        </svg>
      ) : (
        /* Sleeping curled-up pixel cat */
        <svg
          viewBox="0 0 24 24"
          className="size-16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Ears */}
          <rect x="5" y="10" width="2" height="2" fill="#fafafa" />
          <rect x="10" y="10" width="2" height="2" fill="#fafafa" />
          {/* Head + Body curled */}
          <rect x="5" y="12" width="13" height="6" fill="#fafafa" />
          <rect x="6" y="11" width="6" height="1" fill="#fafafa" />
          <rect x="12" y="11" width="5" height="1" fill="#e4e4e7" />
          {/* Closed sleeping eyes */}
          <rect x="6" y="14" width="2" height="1" fill="#18181b" />
          <rect x="9" y="14" width="2" height="1" fill="#18181b" />
          {/* Pink nose */}
          <rect x="8" y="15" width="1" height="1" fill="#f472b6" />
          {/* Paws */}
          <rect x="6" y="18" width="3" height="1" fill="#e4e4e7" />
          <rect x="13" y="18" width="4" height="1" fill="#e4e4e7" />
          {/* Tail */}
          <rect x="18" y="15" width="2" height="2" fill="#e4e4e7" />
        </svg>
      )}
    </button>
  );
}
