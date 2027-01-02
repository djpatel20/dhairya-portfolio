"use client";

import React, { useState } from "react";
import { Bot, Cpu, Layers, RefreshCw, Server } from "lucide-react";

const EXPLORATIONS = [
  {
    title: "Agentic AI Workflows",
    subtitle: "LLM Tool-Use · Multi-Agent Automation",
    icon: Bot,
  },
  {
    title: "NestJS Microservices",
    subtitle: "TypeScript · REST APIs · PostgreSQL",
    icon: Server,
  },
  {
    title: "System Design & Scaling",
    subtitle: "Caching · RBAC · High-Throughput Apps",
    icon: Layers,
  },
  {
    title: "Next.js & Applied AI",
    subtitle: "App Router · Streaming · Edge UX",
    icon: Cpu,
  },
];

export function DevVibeCard() {
  const [index, setIndex] = useState(0);
  const current = EXPLORATIONS[index];
  const Icon = current.icon;

  const cycle = () => {
    setIndex((prev) => (prev + 1) % EXPLORATIONS.length);
  };

  return (
    <div className="mt-7 flex flex-col items-center">
      <div className="w-full max-w-sm">
        <button
          type="button"
          onClick={cycle}
          aria-label="Switch currently exploring topic"
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 text-left shadow-sm transition-all hover:shadow-md cursor-pointer select-none"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-secondary text-foreground transition-transform duration-300 group-hover:scale-105">
              <Icon className="size-6" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Currently exploring</span>
              </div>
              <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-emerald-500">
                {current.title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {current.subtitle}
              </p>
            </div>
          </div>

          <RefreshCw className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:rotate-90 group-hover:text-foreground" />
        </button>

        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          CLICK TO SWITCH · {index + 1}/{EXPLORATIONS.length}
        </span>
      </div>
    </div>
  );
}
