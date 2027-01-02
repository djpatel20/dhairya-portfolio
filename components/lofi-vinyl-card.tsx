"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipForward } from "lucide-react";

interface FocusTrack {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
}

const TRACKS: FocusTrack[] = [
  {
    id: "lofi-chords",
    title: "Midnight Lo-Fi",
    subtitle: "Warm Rhodes · Vinyl Crackle",
    accent: "from-amber-500/30 via-rose-500/20 to-indigo-500/30",
  },
  {
    id: "night-rain",
    title: "Monsoon Rain",
    subtitle: "Filtered Brown Noise · Focus",
    accent: "from-cyan-500/30 via-blue-500/20 to-slate-500/30",
  },
  {
    id: "deep-focus",
    title: "Deep Work Pad",
    subtitle: "Soft Harmonic Drone · 432Hz",
    accent: "from-emerald-500/30 via-teal-500/20 to-zinc-500/30",
  },
];

export function LofiVinylCard() {
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopNodesRef = useRef<(() => void) | null>(null);

  const track = TRACKS[trackIdx];

  const stopAudio = () => {
    if (stopNodesRef.current) {
      stopNodesRef.current();
      stopNodesRef.current = null;
    }
  };

  const startAudio = (id: string) => {
    stopAudio();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.45);
    masterGain.connect(ctx.destination);

    const cleanups: Array<() => void> = [];

    if (id === "night-rain") {
      // Filtered brown noise for gentle rain
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.4;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;

      noise.connect(filter);
      filter.connect(masterGain);
      noise.start();

      cleanups.push(() => {
        try {
          noise.stop();
          noise.disconnect();
        } catch {}
      });
    } else if (id === "lofi-chords") {
      // Warm Rhodes-style major 7th chord + subtle vinyl crackle
      const freqs = [220, 261.63, 329.63, 392.0]; // Am7
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 820;
      filter.connect(masterGain);

      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        osc.detune.value = (idx - 1.5) * 4;
        oscGain.gain.value = 0.16;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      // Subtle vinyl crackle
      const crackleSize = ctx.sampleRate * 2;
      const crackleBuf = ctx.createBuffer(1, crackleSize, ctx.sampleRate);
      const crackleData = crackleBuf.getChannelData(0);
      for (let i = 0; i < crackleSize; i++) {
        crackleData[i] = Math.random() > 0.997 ? (Math.random() * 2 - 1) * 0.25 : 0;
      }
      const crackle = ctx.createBufferSource();
      crackle.buffer = crackleBuf;
      crackle.loop = true;
      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 0.35;
      crackle.connect(crackleGain);
      crackleGain.connect(masterGain);
      crackle.start();

      cleanups.push(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {}
        });
        try {
          crackle.stop();
          crackle.disconnect();
        } catch {}
      });
    } else {
      // Deep Work harmonic pad
      const freqs = [108, 162, 216, 324];
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 540;
      filter.connect(masterGain);

      const oscs = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        oscGain.gain.value = 0.18 / (i + 1);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      cleanups.push(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {}
        });
      });
    }

    stopNodesRef.current = () => {
      try {
        masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          ctx.currentTime + 0.15
        );
      } catch {}
      setTimeout(() => {
        cleanups.forEach((fn) => fn());
        try {
          masterGain.disconnect();
        } catch {}
      }, 160);
    };
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
    } else {
      startAudio(track.id);
      setPlaying(true);
    }
  };

  const nextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (trackIdx + 1) % TRACKS.length;
    setTrackIdx(nextIdx);
    if (playing) {
      startAudio(TRACKS[nextIdx].id);
    }
  };

  return (
    <div className="mt-7 flex flex-col items-center">
      <div className="w-full max-w-sm">
        <div
          role="button"
          tabIndex={0}
          onClick={togglePlay}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              togglePlay();
            }
          }}
          aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-sm transition-all hover:shadow-md cursor-pointer select-none"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Spinning Vinyl Disc */}
            <div
              className={`relative size-16 shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700 bg-zinc-900 flex items-center justify-center ${
                playing ? "animate-[spin_6s_linear_infinite]" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${track.accent}`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-1.5 rounded-full border border-white/10"
              />
              <span
                aria-hidden="true"
                className="absolute inset-3.5 rounded-full border border-white/10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.16)_45deg,transparent_90deg,transparent_180deg,rgba(255,255,255,0.16)_225deg,transparent_270deg)]"
              />
              <span
                aria-hidden="true"
                className="relative z-10 size-3.5 rounded-full border border-white/30 bg-neutral-950"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span
                  className={`size-1.5 rounded-full ${
                    playing
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-muted-foreground/50"
                  }`}
                />
                <span>{playing ? "Now playing" : "Focus radio"}</span>
              </div>
              <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-emerald-500">
                {track.title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {track.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next focus track"
              title="Next track"
              className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
            >
              <SkipForward className="size-4" />
            </button>
            <span className="flex size-8 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors group-hover:border-foreground/30">
              {playing ? (
                <Pause className="size-3.5" />
              ) : (
                <Play className="size-3.5 ml-0.5" />
              )}
            </span>
          </div>
        </div>

        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          BUILT-IN LO-FI RADIO · {trackIdx + 1}/{TRACKS.length}
        </span>
      </div>
    </div>
  );
}
