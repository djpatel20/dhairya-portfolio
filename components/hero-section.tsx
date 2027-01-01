"use client";

import React, { useEffect, useState } from "react";
import { BadgeCheck, Eye, RefreshCcw } from "lucide-react";
import { Crosshair } from "./grid-primitives";
import { useAvatar } from "./site-shell";
import { PROFILE } from "@/lib/portfolio-data";

export function HeroSection() {
  const { useIllustrated, isGlitching, toggleAvatar } = useAvatar();
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [views, setViews] = useState(1428);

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

  return (
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after relative">
      <Crosshair position="top-left" />
      <Crosshair position="top-right" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5">
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Avatar with CRT glitch swap */}
          <div
            className={`relative size-24 sm:size-28 shrink-0 overflow-hidden rounded-xl border border-border bg-card avatar-scanlines ${
              isGlitching ? "avatar-glitch-active" : ""
            }`}
          >
            <img
              src={useIllustrated ? "/pfp2.jpg" : "/pfp1.png"}
              alt={PROFILE.name}
              className="size-full object-cover"
            />
          </div>

          <div className="space-y-1">
            <button
              type="button"
              onClick={toggleAvatar}
              title="Switch Avatar [P]"
              aria-label="Toggle illustrated avatar"
              className="mb-1 inline-flex size-5 items-center justify-center rounded-full border border-border bg-secondary/70 text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground cursor-pointer"
            >
              <RefreshCcw className="size-2.5" />
            </button>

            <div className="flex items-center gap-2">
              <h1 className="font-pixel text-2xl sm:text-3xl font-black leading-none tracking-tight">
                {PROFILE.name}
              </h1>
              <BadgeCheck className="size-5 text-[#3080ff] shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground transition-opacity duration-300">
              {PROFILE.subtitles[subtitleIdx]}
            </p>

            <div className="flex items-center gap-2 pt-0.5 font-mono text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.statusText}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-start font-mono text-xs text-muted-foreground">
          <Eye className="size-3.5" />
          <span>{views.toLocaleString()}</span>
        </div>
      </div>
    </section>
  );
}
