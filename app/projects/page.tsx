"use client";

import React, { useState } from "react";
import { GitHubIcon, HatchedDivider } from "@/components/grid-primitives";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";

const CATEGORIES = ["All", "Full-Stack", "AI", "Frontend"] as const;

function ProjectPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative h-52 w-full overflow-hidden rounded-lg border border-border p-3 flex flex-col justify-between"
      style={{
        background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-md border border-white/15 bg-zinc-950/85 backdrop-blur-xs shadow-lg">
        <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1.5">
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-zinc-600" />
            <span className="size-2 rounded-full bg-zinc-600" />
            <span className="size-2 rounded-full bg-zinc-600" />
          </div>
          <span className="truncate max-w-[180px] font-mono text-[10px] text-zinc-400">
            {project.liveUrl
              ? project.liveUrl.replace("https://", "")
              : `github.com/djpatel20/${project.slug}`}
          </span>
          <span className="w-6" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
          <span className="mb-1.5 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
            {project.category}
          </span>
          <p className="font-pixel text-base sm:text-lg font-semibold text-white line-clamp-1">
            {project.title}
          </p>
          <p className="mt-1 font-mono text-[11px] text-zinc-400 line-clamp-1">
            {project.tech.slice(0, 3).join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <HatchedDivider />

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-3">
        <h1 className="font-pixel text-3xl font-semibold tracking-tight text-foreground">
          Projects
        </h1>
      </section>

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-4">
        <p className="font-mono text-sm leading-relaxed text-muted-foreground">
          Projects I&apos;ve built along the way — from enterprise RBAC platforms
          and AI-powered tools to motion-driven frontends and full-stack web
          applications.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                activeCategory === cat
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
              {cat === "All" ? ` (${PROJECTS.length})` : ""}
            </button>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-edge sm:block"
        />
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-dashed border-border bg-background/80 p-2"
            >
              <div className="space-y-3 p-1.5">
                <ProjectPreview project={project} />

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-foreground leading-snug">
                      {project.title}
                    </h2>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {project.date}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-border bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 border-t border-border divide-x divide-border text-sm">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center py-2.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    Live link
                  </a>
                ) : (
                  <span className="flex items-center justify-center py-2.5 text-muted-foreground/40 select-none">
                    Repo only
                  </span>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <span>GitHub</span>
                  <GitHubIcon className="size-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
