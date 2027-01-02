"use client";

import React, { useEffect, useState } from "react";
import { GitBranch } from "lucide-react";
import { GitHubIcon } from "./grid-primitives";
import { PROFILE } from "@/lib/portfolio-data";

interface LatestRepoData {
  ok: boolean;
  repo?: string;
  description?: string | null;
  language?: string;
  url?: string;
  pushedAt?: string;
}

function formatSyncedTime(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function LiveActivityCard() {
  const [data, setData] = useState<LatestRepoData | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github-latest")
      .then((res) => res.json())
      .then((json: LatestRepoData) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) setData({ ok: false });
      });

    return () => {
      active = false;
    };
  }, []);

  const title = data?.ok && data.repo ? data.repo : PROFILE.nowBuilding.title;
  const subtitle =
    data?.ok && data.repo
      ? `${data.language || "TypeScript"} · Latest GitHub push`
      : PROFILE.nowBuilding.subtitle;
  const href = data?.ok && data.url ? data.url : PROFILE.githubUrl;
  const syncedTime = formatSyncedTime(data?.pushedAt);

  return (
    <div className="mt-7 flex flex-col items-center">
      <div className="w-full max-w-sm">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-sm transition-all hover:shadow-md"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-secondary text-foreground">
              <GitBranch className="size-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Recently shipped</span>
              </div>
              <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-emerald-500">
                {title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {subtitle}
              </p>
            </div>
          </div>

          <GitHubIcon className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
        </a>

        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {syncedTime ? `SYNCED ${syncedTime}` : "LIVE GITHUB ACTIVITY"}
        </span>
      </div>
    </div>
  );
}
