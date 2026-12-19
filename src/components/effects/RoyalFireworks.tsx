"use client";

import React, { useEffect, useRef } from "react";

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  trailX: number;
  trailY: number;
}

const JOYFUL_PALETTE = [
  "#FFD700",
  "#FF8C1A",
  "#FF2E63",
  "#00C98D",
  "#38BDF8",
  "#FF5722",
];

const MAX_SPARKS = 140;

export function launchRoyalFireworks(count = 4) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("shahi:fireworks", { detail: { count } }));
}

export function RoyalFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const explode = (cx: number, cy: number, color: string, count = 32) => {
      const allowed = Math.max(10, Math.min(count, MAX_SPARKS - sparks.length));
      for (let i = 0; i < allowed; i++) {
        const angle = (Math.PI * 2 * i) / allowed + (Math.random() - 0.5) * 0.2;
        const speed = 2.0 + Math.random() * 4.8;
        sparks.push({
          x: cx,
          y: cy,
          trailX: cx,
          trailY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.016 + Math.random() * 0.012,
          color: i % 3 === 0 ? "#FFD700" : color,
          size: 2.0 + Math.random() * 1.8,
        });
      }
    };

    const launchRocket = (targetX?: number, targetY?: number) => {
      if (rockets.length >= 6) return;
      const x = targetX ?? width * (0.14 + Math.random() * 0.72);
      const ty = targetY ?? height * (0.14 + Math.random() * 0.34);
      const color = JOYFUL_PALETTE[Math.floor(Math.random() * JOYFUL_PALETTE.length)];
      rockets.push({
        x,
        y: height + 8,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.5 + Math.random() * 3),
        targetY: ty,
        color,
      });
    };

    // Opening burst
    for (let i = 0; i < 3; i++) {
      window.setTimeout(() => launchRocket(), i * 260);
    }

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      launchRocket();
    }, 2800);

    const onCustomFirework = (e: Event) => {
      const detail = (e as CustomEvent<{ count?: number; x?: number; y?: number }>).detail;
      if (typeof detail?.x === "number" && typeof detail?.y === "number") {
        const color = JOYFUL_PALETTE[Math.floor(Math.random() * JOYFUL_PALETTE.length)];
        explode(detail.x, detail.y, color, 34);
      } else {
        const n = Math.min(5, detail?.count ?? 4);
        for (let i = 0; i < n; i++) {
          window.setTimeout(() => launchRocket(), i * 160);
        }
      }
    };
    window.addEventListener("shahi:fireworks", onCustomFirework);

    let rafId = 0;
    const render = () => {
      if (!document.hidden && (rockets.length > 0 || sparks.length > 0)) {
        ctx.clearRect(0, 0, width, height);

        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.08;

          ctx.globalAlpha = 0.35;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -1.2) {
            explode(r.x, r.y, r.color, width < 768 ? 24 : 36);
            rockets.splice(i, 1);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.trailX = s.x;
          s.trailY = s.y;
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.055;
          s.vx *= 0.985;
          s.alpha -= s.decay;

          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = s.alpha;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(s.trailX, s.trailY);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          ctx.globalAlpha = s.alpha * 0.4;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 1.9, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (rockets.length === 0 && sparks.length === 0) {
        ctx.clearRect(0, 0, width, height);
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
      window.removeEventListener("resize", resize);
      window.removeEventListener("shahi:fireworks", onCustomFirework);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
