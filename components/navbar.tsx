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
      className="sticky top-0 z-50 w-full overflow-x-clip bg-background/95 backdrop-blur-xs px-2 pt-2 transition-shadow data-[affix=true]:shadow-[0_0_20px_rgba(0,0,0,0.25)]"
    >
      <div className="mx-auto flex h-12 w-full items-center justify-between border-x border-edge px-4 md:max-w-3xl screen-line-before screen-line-after">
        <Link
          href="/"
          aria-label="Home"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <PixelMonogram text={PROFILE.monogram} />
        </Link>

        <nav className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className={`text-sm transition-colors ${
              pathname === "/"
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Home
          </Link>

          <Link
            href="/projects"
            className={`text-sm transition-colors ${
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
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              <span>More</span>
              <ChevronDown
                className={`size-3.5 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-lg border border-border bg-popover p-1.5 shadow-xl z-50">
                <Link
                  href="/certifications"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-md px-2.5 py-1.5 text-sm text-popover-foreground hover:bg-accent transition-colors"
                >
                  Certifications
                </Link>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-md px-2.5 py-1.5 text-sm text-popover-foreground hover:bg-accent transition-colors"
                >
                  Resume
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="block rounded-md px-2.5 py-1.5 text-sm text-popover-foreground hover:bg-accent transition-colors"
                >
                  GitHub Profile
                </a>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Command Palette"
            className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:inline font-mono text-[11px] rounded border border-border bg-secondary px-1.5 py-0.5 text-foreground/80">
              Ctrl
            </span>
            <span className="hidden sm:inline font-mono text-[11px] rounded border border-border bg-secondary px-1.5 py-0.5 text-foreground/80">
              K
            </span>
          </button>

          <span className="h-4 w-[1px] bg-edge" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle Mode [D]"
            aria-label="Toggle Theme"
            className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
          >
            {theme === "dark" ? (
              <Moon className="size-4" />
            ) : (
              <Sun className="size-4" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
