"use client";

import React, { useState } from "react";
import { ChevronsUpDown, Code2, GraduationCap } from "lucide-react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_GROUPS,
} from "@/lib/portfolio-data";

export function ExperienceSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-6">
      <h2 className="mb-5 font-sans text-2xl sm:text-3xl font-semibold tracking-tight">Experience</h2>

      <div className="space-y-6">
        {EXPERIENCE_GROUPS.map((group) => (
          <div key={group.company} className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-zinc-400 dark:bg-zinc-500" />
              <h3 className="text-lg font-medium leading-snug">
                {group.company}
              </h3>
            </div>

            <div className="space-y-4 pl-1">
              {group.items.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                return (
                  <div key={item.id} className="space-y-2.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-start gap-3 text-left group cursor-pointer"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                        <Code2 className="size-3.5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-balance text-foreground group-hover:text-link transition-colors">
                          {item.role}
                        </h4>
                        <p className="font-mono text-xs text-muted-foreground mt-0.5">
                          {item.type} &nbsp;|&nbsp; {item.period}
                        </p>
                      </div>
                      <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground mt-1" />
                    </button>

                    {isOpen && (
                      <ul className="ml-10 list-disc space-y-1.5 pl-4 text-sm text-muted-foreground">
                        {item.bullets.map((b, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="ml-10 flex flex-wrap gap-1.5 pt-1">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-6">
      <h2 className="mb-5 font-sans text-2xl sm:text-3xl font-semibold tracking-tight">Education</h2>

      <div className="space-y-6">
        {EDUCATION_ITEMS.map((edu) => {
          const isOpen = Boolean(openIds[edu.id]);
          return (
            <div key={edu.id} className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                <h3 className="text-lg font-medium leading-snug">
                  {edu.institution}
                </h3>
              </div>

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(edu.id)}
                className="flex w-full items-start gap-3 pl-1 text-left group cursor-pointer"
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                  <GraduationCap className="size-3.5" />
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-balance text-foreground group-hover:text-link transition-colors">
                    {edu.degree}{" "}
                    <span className="text-muted-foreground font-normal">
                      · {edu.field}
                    </span>
                  </h4>
                  <p className="font-mono text-xs text-muted-foreground mt-0.5">
                    {edu.period} &nbsp;·&nbsp; {edu.score}
                  </p>
                </div>
                <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground mt-1" />
              </button>

              {isOpen && (
                <ul className="ml-11 list-disc space-y-1.5 pl-4 text-sm text-muted-foreground">
                  {edu.details.map((d, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
