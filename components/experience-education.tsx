"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after">
      <header className="screen-line-after px-4 py-2">
        <h2 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
          Experience
        </h2>
      </header>

      <div className="divide-y divide-edge">
        {EXPERIENCE_GROUPS.map((group) => (
          <div key={group.company} className="px-4 py-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex size-6 items-center justify-center">
                <span className="size-2 rounded-full bg-zinc-400 dark:bg-zinc-500" />
              </span>
              <h3 className="text-lg font-medium leading-snug text-foreground">
                {group.company}
              </h3>
            </div>

            <div className="space-y-4">
              {group.items.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                return (
                  <div
                    key={item.id}
                    className="relative space-y-2.5 before:absolute before:left-3 before:top-7 before:bottom-0 before:w-px before:bg-border"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-start gap-3 rounded-lg py-1 pr-1 text-left transition-colors hover:bg-accent/50 cursor-pointer"
                    >
                      <span className="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-edge ring-offset-1 ring-offset-background">
                        <Code2 className="size-3.5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-balance text-foreground">
                          {item.role}
                        </h4>
                        <dl className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                          <dd>{item.type}</dd>
                          <dd className="h-3.5 w-px bg-border" aria-hidden="true" />
                          <dd>{item.period}</dd>
                        </dl>
                      </div>
                      <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground mt-1" />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="ml-9 list-disc space-y-1.5 overflow-hidden pl-4 text-sm text-muted-foreground"
                        >
                          {item.bullets.map((b, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {b}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>

                    <div className="ml-9 flex flex-wrap gap-1.5 pt-0.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          data-slot="tag"
                          className="rounded-lg border border-border bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-muted-foreground"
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
    <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after">
      <header className="screen-line-after px-4 py-2">
        <h2 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
          Education
        </h2>
      </header>

      <div>
        {EDUCATION_ITEMS.map((edu, index) => {
          const isOpen = Boolean(openIds[edu.id]);
          const isLast = index === EDUCATION_ITEMS.length - 1;
          return (
            <div
              key={edu.id}
              className={`px-4 py-4 space-y-2.5 ${
                isLast ? "" : "screen-line-after"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-6 items-center justify-center">
                  <span className="size-2 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                </span>
                <h3 className="text-lg font-medium leading-snug text-foreground">
                  {edu.institution}
                </h3>
              </div>

              <div className="relative before:absolute before:left-3 before:top-7 before:bottom-0 before:w-px before:bg-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(edu.id)}
                  className="flex w-full items-start gap-3 rounded-lg py-1 pr-1 text-left transition-colors hover:bg-accent/50 cursor-pointer"
                >
                  <span className="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-edge ring-offset-1 ring-offset-background">
                    <GraduationCap className="size-3.5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-balance text-foreground">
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

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="ml-9 mt-2 list-disc space-y-1.5 overflow-hidden pl-4 text-sm text-muted-foreground"
                    >
                      {edu.details.map((d, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {d}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
