"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUp,
  Award,
  FileText,
  FolderGit2,
  Home,
  Moon,
  Search,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { useTheme } from "./theme-provider";
import { PROFILE } from "@/lib/portfolio-data";

export function CommandPalette({
  onClose,
  onToggleAvatar,
}: {
  onClose: () => void;
  onToggleAvatar?: () => void;
}) {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Projects", href: "/projects", icon: FolderGit2 },
    { label: "Certifications", href: "/certifications", icon: Award },
    { label: "Resume (PDF)", href: PROFILE.resumeUrl, icon: FileText, external: true },
  ].filter((i) => i.label.toLowerCase().includes(q));

  const aiItems = [
    {
      label: "Open in ChatGPT",
      href: `https://chatgpt.com/?q=${encodeURIComponent(
        `Summarize Dhairya Patel's engineering profile (${PROFILE.githubUrl}) and full-stack projects.`
      )}`,
    },
    {
      label: "Open in Claude",
      href: `https://claude.ai/new?q=${encodeURIComponent(
        `Summarize Dhairya Patel's engineering profile (${PROFILE.githubUrl}) and full-stack projects.`
      )}`,
    },
  ].filter((i) => i.label.toLowerCase().includes(q));

  const featureItems = [
    {
      label: "Toggle Dark / Light Mode",
      shortcut: "D",
      icon: Moon,
      action: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      label: "Toggle Profile Avatar",
      shortcut: "P",
      icon: UserCheck,
      action: () => {
        onToggleAvatar?.();
        onClose();
      },
    },
    {
      label: "Scroll to Top",
      shortcut: "Shift+↑",
      icon: ArrowUp,
      action: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        onClose();
      },
    },
  ].filter((i) => i.label.toLowerCase().includes(q));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-edge px-3.5 py-3">
          <Search className="size-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {navItems.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Navigation
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (item.external) {
                        window.open(item.href, "_blank", "noopener,noreferrer");
                      } else {
                        router.push(item.href);
                      }
                      onClose();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors cursor-pointer text-left"
                  >
                    <Icon className="size-4 text-muted-foreground" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {aiItems.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Ask AI
              </div>
              {aiItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onClose}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors"
                >
                  <Sparkles className="size-4 text-muted-foreground" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          )}

          {featureItems.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Features
              </div>
              {featureItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="size-4 text-muted-foreground" />
                      <span>{item.label}</span>
                    </span>
                    <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  </button>
                );
              })}
            </div>
          )}

          {navItems.length === 0 &&
            aiItems.length === 0 &&
            featureItems.length === 0 && (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No matching commands found.
              </p>
            )}
        </div>

        <div className="flex items-center justify-between border-t border-edge bg-secondary/40 px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span>Go to Page</span>
            <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
              ↵
            </kbd>
          </div>
          <div className="flex items-center gap-1.5">
            <span>Exit</span>
            <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
              Esc
            </kbd>
          </div>
        </div>
      </div>
    </div>
  );
}
