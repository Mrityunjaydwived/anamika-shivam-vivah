"use client";

import React from "react";

const PETALS = [
  { left: "6%", delay: "0s", color: "#FF8C1A", size: "h-3.5 w-3.5" },
  { left: "18%", delay: "1.8s", color: "#E11D48", size: "h-3 w-3" },
  { left: "34%", delay: "3.4s", color: "#FFD700", size: "h-3.5 w-3.5" },
  { left: "52%", delay: "0.9s", color: "#FF8C1A", size: "h-3 w-3" },
  { left: "68%", delay: "2.7s", color: "#E11D48", size: "h-3.5 w-3.5" },
  { left: "84%", delay: "4.2s", color: "#FFD700", size: "h-3 w-3" },
  { left: "93%", delay: "5.5s", color: "#FF8C1A", size: "h-3.5 w-3.5" },
];

export function FloatingFlowerPetals({ scoped = false }: { scoped?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${
        scoped ? "absolute inset-0 z-10" : "fixed inset-0 z-20"
      }`}
    >
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className={`animate-petal-fall absolute -top-6 rounded-tl-full rounded-br-full opacity-0 ${p.size}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}
