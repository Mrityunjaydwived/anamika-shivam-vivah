"use client";

import React from "react";

// Lightweight GPU-composited 3D spinning royal location gem pin
export function VenueMini3D() {
  return (
    <div
      className="relative flex h-32 w-32 mx-auto items-center justify-center"
      style={{ perspective: "700px" }}
      aria-hidden="true"
    >
      <div
        className="animate-orbit-glow absolute inset-2 rounded-full border-2 border-dashed border-[#D4AF37]"
        style={{ transform: "rotateX(65deg)" }}
      />
      <div className="animate-float-3d flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A31631] via-[#C92142] to-[#FF8C1A] border-2 border-[#FFE27A] shadow-[0_14px_26px_rgba(163,22,49,0.4)] will-change-transform">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
            fill="#FFE27A"
          />
          <circle cx="12" cy="9" r="2.7" fill="#A31631" />
        </svg>
      </div>
    </div>
  );
}
