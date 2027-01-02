"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Navbar } from "./navbar";
import { CommandPalette } from "./command-palette";
import { Crosshair, DotMatrixBanner, HatchedDivider } from "./grid-primitives";
import { PixelCat } from "./pixel-cat";
import { PROFILE } from "@/lib/portfolio-data";
import { playGlitchSound } from "@/lib/sounds";

interface AvatarContextValue {
  useIllustrated: boolean;
  isGlitching: boolean;
  toggleAvatar: () => void;
}

const AvatarContext = createContext<AvatarContextValue>({
  useIllustrated: false,
  isGlitching: false,
  toggleAvatar: () => {},
});

export function useAvatar() {
  return useContext(AvatarContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [useIllustrated, setUseIllustrated] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  const toggleAvatar = () => {
    if (isGlitching) return;
    playGlitchSound();
    setIsGlitching(true);
    setTimeout(() => {
      setUseIllustrated((v) => !v);
    }, 220);
    setTimeout(() => {
      setIsGlitching(false);
    }, 520);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }

      if (e.key === "Escape" && cmdOpen) {
        setCmdOpen(false);
        return;
      }

      if (isInput) return;

      if (
        (e.key === "p" || e.key === "P") &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        toggleAvatar();
      } else if (e.shiftKey && e.key === "ArrowUp") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdOpen, isGlitching]);

  return (
    <AvatarContext.Provider value={{ useIllustrated, isGlitching, toggleAvatar }}>
      <div className="min-h-screen flex flex-col bg-background text-foreground px-2">
        <Navbar onOpenCommand={() => setCmdOpen(true)} />

        <main className="flex-1">{children}</main>

        <HatchedDivider />

        <footer className="mx-auto w-full md:max-w-3xl pb-2">
          <div className="border-x border-edge screen-line-after relative">
            <Crosshair position="bottom-left" />
            <Crosshair position="bottom-right" />
            <div className="flex items-center justify-between px-4 py-5">
              <div className="font-mono text-[12px] leading-relaxed text-muted-foreground">
                <p>© 2027 {PROFILE.handle}</p>
                <p>Built with love, Next.js and Coffee</p>
              </div>
              <PixelCat />
            </div>
          </div>

          <DotMatrixBanner />
        </footer>

        {cmdOpen && (
          <CommandPalette
            onClose={() => setCmdOpen(false)}
            onToggleAvatar={toggleAvatar}
          />
        )}
      </div>
    </AvatarContext.Provider>
  );
}
