"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { PixelMonogram } from "./grid-primitives";
import { useTheme } from "./theme-provider";
import { PROFILE } from "@/lib/portfolio-data";

export function Navbar({
  onOpenCommand,
}: {
  onOpenCommand: () => void;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [affix, setAffix] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setAffix(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header
      data-affix={affix}
      className="sticky top-0 z-50 w-full overflow-x-clip bg-background px-2 pt-2 transition-shadow data-[affix=true]:shadow-[0_0_16px_0_rgba(0,0,0,0.08)] dark:data-[affix=true]:shadow-[0_0_16px_0_black]"
    >
      <div className="mx-auto flex h-12 w-full items-center gap-2 border-x border-edge px-2 md:max-w-3xl screen-line-before screen-line-after">
        <Link
          href="/"
          aria-label="Home"
          className="flex items-center transition-opacity hover:opacity-80"
        >
          <PixelMonogram text={PROFILE.monogram} />
        </Link>

        <div className="flex-1" />

        <nav className="flex items-center gap-4 font-mono text-sm">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === "/"
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Home
          </Link>

          <Link
            href="/projects"
            className={`transition-colors ${
              pathname === "/projects"
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Projects
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              <span>More</span>
              <ChevronDown
                className={`size-3.5 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute left-0 top-full mt-3 w-44 rounded-xl border border-border bg-popover p-1 shadow-sm ring-1 ring-border/50 z-50 font-mono text-sm">
                <Link
                  href="/certifications"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-lg px-2.5 py-1.5 text-popover-foreground hover:bg-accent transition-colors"
                >
                  Certifications
                </Link>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-lg px-2.5 py-1.5 text-popover-foreground hover:bg-accent transition-colors"
                >
                  Resume
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-lg px-2.5 py-1.5 text-popover-foreground hover:bg-accent transition-colors"
                >
                  GitHub Profile
                </a>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 pl-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Command Palette"
            className="flex h-8 items-center gap-2 rounded-full border border-input bg-white dark:bg-input/30 px-2.5 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:flex items-center gap-1">
              <kbd className="font-mono text-[11px] rounded border border-border bg-secondary px-1.5 py-0.5 text-foreground/80 shadow-[inset_0_-1px_2px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_-1px_2px_rgba(255,255,255,0.12)]">
                Ctrl
              </kbd>
              <kbd className="font-mono text-[11px] rounded border border-border bg-secondary px-1.5 py-0.5 text-foreground/80 shadow-[inset_0_-1px_2px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_-1px_2px_rgba(255,255,255,0.12)]">
                K
              </kbd>
            </span>
          </button>

          <span className="h-4 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle Mode [D]"
            aria-label="Toggle Theme"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
          >
            {theme === "dark" ? (
              <Moon className="size-[18px]" />
            ) : (
              <Sun className="size-[18px]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
