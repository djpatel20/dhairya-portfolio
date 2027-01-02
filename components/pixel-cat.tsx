"use client";

import React, { useState } from "react";
import { playMeowSound } from "@/lib/sounds";

export function PixelCat() {
  const [awake, setAwake] = useState(false);

  return (
    <button
      type="button"
      role="button"
      aria-label="Pixel art cat"
      title={awake ? "Click to let the cat sleep" : "Click to wake the cat"}
      onClick={() => {
        playMeowSound();
        setAwake((v) => !v);
      }}
      className="relative flex size-20 items-center justify-center rounded-md transition-transform active:scale-95 cursor-pointer select-none"
    >
      {!awake && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0.5 right-2.5 flex items-end gap-0.5 font-pixel text-[10px] text-muted-foreground"
        >
          <span className="animate-zzz">z</span>
          <span className="animate-zzz [animation-delay:0.35s] text-[11px]">z</span>
          <span className="animate-zzz [animation-delay:0.7s] text-xs">z</span>
        </span>
      )}

      {awake ? (
        /* Awake sitting pixel cat with dark outline & heterochromia eyes */
        <svg
          viewBox="0 0 28 24"
          className="size-[72px]"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Dark pixel outline */}
          <rect x="7" y="2" width="2" height="1" fill="#18181b" />
          <rect x="15" y="2" width="2" height="1" fill="#18181b" />
          <rect x="6" y="3" width="1" height="8" fill="#18181b" />
          <rect x="17" y="3" width="1" height="8" fill="#18181b" />
          <rect x="9" y="3" width="6" height="1" fill="#18181b" />
          {/* White head & ears */}
          <rect x="7" y="3" width="2" height="2" fill="#fafafa" />
          <rect x="15" y="3" width="2" height="2" fill="#fafafa" />
          <rect x="7" y="4" width="10" height="7" fill="#fafafa" />
          <rect x="8" y="4" width="1" height="1" fill="#f472b6" />
          <rect x="15" y="4" width="1" height="1" fill="#f472b6" />
          {/* Heterochromia eyes */}
          <rect x="9" y="7" width="2" height="2" fill="#38bdf8" />
          <rect x="13" y="7" width="2" height="2" fill="#34d399" />
          {/* Nose */}
          <rect x="11" y="9" width="2" height="1" fill="#f472b6" />
          {/* Body + outline */}
          <rect x="6" y="11" width="1" height="9" fill="#18181b" />
          <rect x="17" y="11" width="1" height="9" fill="#18181b" />
          <rect x="7" y="20" width="10" height="1" fill="#18181b" />
          <rect x="7" y="11" width="10" height="9" fill="#fafafa" />
          {/* Paws */}
          <rect x="8" y="19" width="3" height="1" fill="#d4d4d8" />
          <rect x="13" y="19" width="3" height="1" fill="#d4d4d8" />
          {/* Curled tail */}
          <rect x="18" y="16" width="3" height="2" fill="#fafafa" />
          <rect x="20" y="12" width="2" height="4" fill="#fafafa" />
        </svg>
      ) : (
        /* Sleeping curled-up pixel cat with dark outline */
        <svg
          viewBox="0 0 28 24"
          className="size-[72px]"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Ears */}
          <rect x="5" y="9" width="2" height="1" fill="#18181b" />
          <rect x="11" y="9" width="2" height="1" fill="#18181b" />
          <rect x="5" y="10" width="2" height="2" fill="#fafafa" />
          <rect x="11" y="10" width="2" height="2" fill="#fafafa" />
          {/* Body outline */}
          <rect x="4" y="11" width="1" height="8" fill="#18181b" />
          <rect x="7" y="11" width="4" height="1" fill="#18181b" />
          <rect x="13" y="11" width="7" height="1" fill="#18181b" />
          <rect x="20" y="12" width="1" height="7" fill="#18181b" />
          <rect x="5" y="19" width="15" height="1" fill="#18181b" />
          {/* White body */}
          <rect x="5" y="12" width="15" height="7" fill="#fafafa" />
          {/* Sleeping eyes */}
          <rect x="7" y="14" width="2" height="1" fill="#18181b" />
          <rect x="11" y="14" width="2" height="1" fill="#18181b" />
          {/* Pink nose */}
          <rect x="9" y="15" width="2" height="1" fill="#f472b6" />
          {/* Tail tip */}
          <rect x="21" y="16" width="2" height="2" fill="#fafafa" />
          <rect x="21" y="15" width="2" height="1" fill="#18181b" />
          <rect x="23" y="16" width="1" height="2" fill="#18181b" />
          <rect x="21" y="18" width="2" height="1" fill="#18181b" />
        </svg>
      )}
    </button>
  );
}
