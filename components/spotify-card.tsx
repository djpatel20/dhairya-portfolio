"use client";

import React, { useEffect, useState } from "react";
import { Disc3 } from "lucide-react";

interface SpotifyState {
  configured: boolean;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  syncedAt?: string;
}

function SpotifyLogo({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

function formatSyncedTime(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function SpotifyCard() {
  const [data, setData] = useState<SpotifyState | null>(null);

  useEffect(() => {
    let active = true;

    const load = () => {
      fetch("/api/spotify")
        .then((res) => res.json())
        .then((json: SpotifyState) => {
          if (active) setData(json);
        })
        .catch(() => {
          if (active) setData({ configured: false, isPlaying: false });
        });
    };

    load();
    const timer = setInterval(load, 60_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const hasTrack = Boolean(data?.configured && data?.title);
  const syncedTime = formatSyncedTime(data?.syncedAt);

  const cardInner = (
    <div className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Spinning Vinyl Album Art */}
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700 bg-zinc-900 flex items-center justify-center">
          {hasTrack && data?.albumImageUrl ? (
            <img
              src={data.albumImageUrl}
              alt={data.album || data.title || "Album art"}
              className={`size-full object-cover ${
                data.isPlaying ? "animate-[spin_8s_linear_infinite]" : ""
              }`}
            />
          ) : (
            <Disc3 className="size-7 text-zinc-400" />
          )}
          {/* Vinyl center hole & subtle sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.12)_45deg,transparent_90deg,transparent_180deg,rgba(255,255,255,0.12)_225deg,transparent_270deg)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute size-3 rounded-full border border-white/25 bg-neutral-950"
          />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <span
              className={`size-1.5 rounded-full ${
                data?.isPlaying
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-muted-foreground/60"
              }`}
            />
            <span>
              {!data
                ? "Syncing..."
                : data.isPlaying
                  ? "Now playing"
                  : hasTrack
                    ? "Last played"
                    : data.configured
                      ? "Spotify connected"
                      : "Spotify"}
            </span>
          </div>

          <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-[#1DB954]">
            {hasTrack
              ? data?.title
              : data === null
                ? "Loading track..."
                : data.configured
                  ? "No recent tracks"
                  : "Not synced yet"}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            {hasTrack
              ? data?.artist
              : data === null
                ? "Connecting to Spotify"
                : data.configured
                  ? "Play a song on Spotify to show here"
                  : "Add LASTFM_* or SPOTIFY_* env vars"}
          </p>
        </div>
      </div>

      <SpotifyLogo className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-[#1DB954]" />
    </div>
  );

  return (
    <div className="mt-7 flex flex-col items-center">
      <div className="w-full max-w-sm">
        {hasTrack && data?.songUrl ? (
          <a
            href={data.songUrl}
            target="_blank"
            rel="noreferrer"
            className="block"
          >
            {cardInner}
          </a>
        ) : (
          cardInner
        )}
        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {syncedTime
            ? `SYNCED ${syncedTime}`
            : data?.configured
              ? "SPOTIFY SYNCED"
              : "SPOTIFY ACTIVITY"}
        </span>
      </div>
    </div>
  );
}
