"use client";

import React, { useEffect, useState } from "react";
import { Contrast, Eye, X } from "lucide-react";
import { Crosshair } from "./grid-primitives";
import { useAvatar } from "./site-shell";
import { PROFILE } from "@/lib/portfolio-data";

export function HeroSection() {
  const { useIllustrated, isGlitching, toggleAvatar } = useAvatar();
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [views, setViews] = useState(1428);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIdx((i) => (i + 1) % PROFILE.subtitles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;
    const key = "dp-view-counted";
    const alreadyCounted = window.sessionStorage.getItem(key) === "1";

    fetch("/api/views", { method: alreadyCounted ? "GET" : "POST" })
      .then((res) => res.json())
      .then((data: { views?: number }) => {
        if (!active || typeof data.views !== "number") return;
        setViews(data.views);
        if (!alreadyCounted) {
          window.sessionStorage.setItem(key, "1");
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const avatarSrc = useIllustrated ? "/pfp1.png" : "/pfp2.jpg";

  return (
    <>
      <section className="mx-auto flex w-full md:max-w-3xl border-x border-edge screen-line-after relative">
        <Crosshair position="top-left" />
        <Crosshair position="top-right" />

        {/* Left Avatar Column */}
        <div className="shrink-0 border-r border-edge p-3 sm:p-5">
          <div className="rounded-[12px] border border-border bg-card p-[4px]">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open profile picture"
              aria-haspopup="dialog"
              className={`relative block size-24 sm:size-32 overflow-hidden rounded-[8px] bg-background avatar-scanlines cursor-pointer focus:outline-none ${
                isGlitching ? "avatar-glitch-active" : ""
              }`}
            >
              <img
                src={avatarSrc}
                alt={PROFILE.name}
                className={`size-full object-cover ${
                  useIllustrated ? "" : "scale-110 object-top"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Info Column */}
        <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 min-w-0">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={toggleAvatar}
              title="Switch Avatar [P]"
              aria-label="Toggle illustrated avatar"
              className="inline-flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
            >
              <Contrast className="size-3.5" />
            </button>

            <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Eye className="size-3.5" />
              <span>{views.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="font-pixel text-2xl sm:text-3xl font-bold leading-none tracking-tight text-foreground">
                {PROFILE.name}
              </h1>
              <svg
                viewBox="0 0 24 24"
                className="size-[18px] shrink-0 text-[#3080ff]"
                fill="currentColor"
                aria-label="Verified"
              >
                <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
              </svg>
            </div>

            <p className="font-mono text-sm text-muted-foreground transition-opacity duration-300">
              {PROFILE.subtitles[subtitleIdx]}
            </p>

            <div className="flex items-center gap-2 pt-0.5 font-mono text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-muted-foreground/50" />
              <span>{PROFILE.statusText}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Avatar Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PROFILE.name}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full rounded-2xl border border-border bg-card p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="size-4" />
            </button>
            <img
              src={avatarSrc}
              alt={PROFILE.name}
              className="w-full rounded-xl object-cover"
            />
          </div>
        </div>
      )}
    </>
  );
}
