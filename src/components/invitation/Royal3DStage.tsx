"use client";

import React, { useEffect, useRef } from "react";

// Lightweight GPU-composited 3D golden rings & depth parallax stage (zero WebGL shader lag)
export function Royal3DStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      const px = (e.clientX / window.innerWidth - 0.5) * 18;
      const py = (e.clientY / window.innerHeight - 0.5) * 12;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (stageRef.current) {
          stageRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(
            1
          )}px, 0)`;
        }
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex items-center justify-center"
    >
      <div
        ref={stageRef}
        className="relative h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] will-change-transform transition-transform duration-300 ease-out"
        style={{ perspective: "1200px" }}
      >
        <div
          className="animate-spin-slow absolute inset-6 rounded-full border-[3px] border-[#D4AF37]/35 shadow-[0_0_40px_rgba(255,215,0,0.2)]"
          style={{ transform: "rotateX(58deg)" }}
        />
        <div
          className="animate-spin-slow absolute inset-16 rounded-full border-2 border-dashed border-[#FF8C1A]/35"
          style={{ animationDirection: "reverse", transform: "rotateY(45deg)" }}
        />
        <div
          className="animate-spin-slow absolute inset-28 rounded-full border-2 border-[#A31631]/20"
          style={{ transform: "rotateX(-50deg)" }}
        />
      </div>
    </div>
  );
}
