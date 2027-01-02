"use client";

import React, { useEffect, useState } from "react";
import { GitHubIcon } from "./grid-primitives";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getLevelClass(level: number) {
  switch (level) {
    case 1:
      return "bg-zinc-300 dark:bg-zinc-800";
    case 2:
      return "bg-zinc-400 dark:bg-zinc-600";
    case 3:
      return "bg-zinc-600 dark:bg-zinc-400";
    case 4:
      return "bg-zinc-900 dark:bg-zinc-100";
    default:
      return "bg-zinc-100 dark:bg-[#161619]";
  }
}

export function GitHubActivity() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [codedToday, setCodedToday] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github-contributions")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const contribs: ContributionDay[] = Array.isArray(data?.contributions)
          ? data.contributions
          : [];
        if (contribs.length > 0) {
          setDays(contribs);
          setTotal(typeof data.total === "number" ? data.total : 0);
          const last = contribs[contribs.length - 1];
          setCodedToday(Boolean(last && last.level > 0));
          return;
        }
        throw new Error("Empty contributions");
      })
      .catch(() => {
        const fallback: ContributionDay[] = [];
        const now = new Date();
        for (let i = 364; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(d.getDate() - i);
          fallback.push({
            date: d.toISOString().slice(0, 10),
            count: 0,
            level: 0,
          });
        }
        if (active) setDays(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const weeks: ContributionDay[][] = [];
  if (days.length > 0) {
    const firstDay = new Date(days[0].date + "T00:00:00").getDay();
    const padded: (ContributionDay | null)[] = [
      ...Array(firstDay).fill(null),
      ...days,
    ];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7) as ContributionDay[]);
    }
  }

  const monthLabels: { index: number; label: string }[] = [];
  let lastMonth = -1;
  let lastIdx = -4;
  weeks.forEach((week, idx) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const m = new Date(firstValid.date + "T00:00:00").getMonth();
    if (m !== lastMonth && idx - lastIdx >= 3) {
      monthLabels.push({ index: idx, label: MONTH_NAMES[m] });
      lastMonth = m;
      lastIdx = idx;
    } else if (m !== lastMonth) {
      lastMonth = m;
    }
  });

  return (
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after">
      <header className="screen-line-after px-4 py-2">
        <h2 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
          GitHub Activity
        </h2>
      </header>

      <div className="px-4 sm:px-6 py-4">
        {loading ? (
          <div className="h-[140px] w-full animate-pulse rounded-md bg-secondary/40" />
        ) : (
          <div className="w-full overflow-x-auto md:overflow-visible">
            <div className="mx-auto w-fit">
              <div className="mb-2 flex items-center justify-end gap-1.5 font-mono text-xs text-muted-foreground">
                <GitHubIcon className="size-3.5" />
                <span>{codedToday ? "Coded today" : "Didn't code today"}</span>
              </div>

              {/* Month labels */}
              <div className="mb-1.5 flex pl-8 font-mono text-[11px] text-muted-foreground relative h-4">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.index}`}
                    style={{ left: `${32 + m.index * 12}px` }}
                    className="absolute"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {/* Weekday labels */}
                <div className="flex flex-col justify-between py-0.5 pr-1 font-mono text-[10px] text-muted-foreground w-6 shrink-0">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* Contribution squares */}
                <div className="flex gap-[2.5px]">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[2.5px]">
                      {Array.from({ length: 7 }).map((_, dIdx) => {
                        const day = week[dIdx];
                        if (!day) {
                          return (
                            <span
                              key={dIdx}
                              className="size-[9.5px] rounded-[2px]"
                            />
                          );
                        }
                        return (
                          <span
                            key={day.date}
                            onMouseEnter={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                            title={`${day.count} contributions on ${day.date}`}
                            className={`size-[9.5px] rounded-[2px] transition-colors ${getLevelClass(
                              day.level
                            )} hover:ring-1 hover:ring-foreground/50`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer legend */}
              <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>
                  {hovered
                    ? `${hovered.count} contributions on ${hovered.date}`
                    : `${total} activities in the last year`}
                </span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`size-[9.5px] rounded-[2px] ${getLevelClass(lvl)}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
