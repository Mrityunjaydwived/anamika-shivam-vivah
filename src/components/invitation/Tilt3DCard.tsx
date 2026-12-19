"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

// Zero-rerender GPU-accelerated 3D tilt card
export function Tilt3DCard({
  children,
  className = "",
  intensity = 8,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * intensity * 2;
    const rx = (0.5 - py) * intensity * 1.4;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2
        )}deg) scale(1.01)`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.opacity = "0.42";
        sheenRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(
          1
        )}% ${(py * 100).toFixed(1)}%, rgba(255,236,153,0.45), transparent 55%)`;
      }
    });
  };

  const reset = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0.14";
    }
  };

  return (
    <div style={{ perspective: "1400px" }} className={cn("w-full", className)}>
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="relative h-full w-full transition-transform duration-200 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 z-20"
          style={{
            opacity: 0.14,
            background: "radial-gradient(circle at 50% 50%, rgba(255,236,153,0.45), transparent 55%)",
          }}
        />
        <div style={{ transform: "translateZ(18px)" }} className="relative z-10 h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
