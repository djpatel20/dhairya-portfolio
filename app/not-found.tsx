"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HatchedDivider, PixelMonogram } from "@/components/grid-primitives";
import { PROFILE } from "@/lib/portfolio-data";

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let dinoY = 92;
    let velY = 0;
    const groundY = 92;
    let obstacles: { x: number; w: number; h: number }[] = [];
    let frame = 0;
    let localScore = 0;
    let isRunning = started && !gameOver;

    const jump = () => {
      if (!started) {
        setStarted(true);
        setGameOver(false);
        setScore(0);
        return;
      }
      if (gameOver) {
        setGameOver(false);
        setScore(0);
        dinoY = groundY;
        velY = 0;
        obstacles = [];
        frame = 0;
        return;
      }
      if (dinoY >= groundY) {
        velY = -10.5;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ground line
      ctx.strokeStyle = "#52525b";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY + 18);
      ctx.lineTo(canvas.width, groundY + 18);
      ctx.stroke();

      if (isRunning) {
        frame++;
        dinoY += velY;
        velY += 0.6;
        if (dinoY > groundY) {
          dinoY = groundY;
          velY = 0;
        }

        if (frame % 75 === 0) {
          obstacles.push({
            x: canvas.width,
            w: 12,
            h: 18 + Math.floor(Math.random() * 14),
          });
        }

        obstacles.forEach((o) => {
          o.x -= 4.2;
        });
        obstacles = obstacles.filter((o) => o.x + o.w > 0);

        for (const o of obstacles) {
          const dinoBox = { x: 34, y: dinoY, w: 16, h: 18 };
          const obsBox = {
            x: o.x,
            y: groundY + 18 - o.h,
            w: o.w,
            h: o.h,
          };
          if (
            dinoBox.x < obsBox.x + obsBox.w &&
            dinoBox.x + dinoBox.w > obsBox.x &&
            dinoBox.y < obsBox.y + obsBox.h &&
            dinoBox.y + dinoBox.h > obsBox.y
          ) {
            isRunning = false;
            setGameOver(true);
          }
        }

        if (frame % 6 === 0) {
          localScore++;
          setScore(localScore);
        }
      }

      // Draw pixel dino
      ctx.fillStyle = "#fafafa";
      ctx.fillRect(34, dinoY, 16, 18);
      ctx.fillStyle = "#09090b";
      ctx.fillRect(44, dinoY + 3, 3, 3);

      // Draw obstacles
      ctx.fillStyle = "#9f9fa9";
      obstacles.forEach((o) => {
        ctx.fillRect(o.x, groundY + 18 - o.h, o.w, o.h);
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [started, gameOver]);

  return (
    <>
      <HatchedDivider />

      <section className="mx-auto w-full md:max-w-3xl border-x border-edge screen-line-after px-4 py-14 text-center space-y-6">
        <div className="flex justify-center">
          <PixelMonogram text={PROFILE.monogram} />
        </div>

        <div className="space-y-2">
          <h1 className="font-pixel text-3xl sm:text-4xl font-bold">
            PAGE NOT FOUND 404
          </h1>
          <p className="text-sm text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent"
          >
            <span>Go to Home</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mx-auto max-w-md pt-6 space-y-2">
          <p className="font-mono text-xs text-muted-foreground">
            Wanna play the dino game until then?? Press Spacebar to start :)
          </p>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="flex justify-between font-mono text-[11px] text-muted-foreground mb-1">
              <span>{gameOver ? "GAME OVER — PRESS SPACE" : started ? "RUNNING" : "READY"}</span>
              <span>SCORE: {score}</span>
            </div>
            <canvas
              ref={canvasRef}
              width={400}
              height={120}
              className="w-full h-[120px] rounded bg-zinc-950"
            />
          </div>
        </div>
      </section>
    </>
  );
}
