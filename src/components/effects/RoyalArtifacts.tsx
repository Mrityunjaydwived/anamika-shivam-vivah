"use client";

import React from "react";
import { useWedding } from "@/context/WeddingContext";

export function MarigoldToran() {
  const { simpleMode } = useWedding();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${
        simpleMode ? "" : "animate-sway-gentle"
      }`}
    >
      <svg
        viewBox="0 0 900 72"
        preserveAspectRatio="none"
        className="w-full h-11 sm:h-14"
      >
        {/* Festive Arching Marigold Garlands (बंदनवार) */}
        {[0, 150, 300, 450, 600, 750].map((x) => (
          <g key={x}>
            <path
              d={`M ${x} 4 Q ${x + 75} 52 ${x + 150} 4`}
              fill="none"
              stroke="#1B7A56"
              strokeWidth="3"
            />
            {[25, 50, 75, 100, 125].map((dx, i) => {
              const cy = dx === 75 ? 28 : dx === 50 || dx === 100 ? 23 : 15;
              const fill = i % 2 === 0 ? "#FF8C1A" : "#FFD700";
              return (
                <g key={dx}>
                  <circle cx={x + dx} cy={cy} r="7.5" fill={fill} />
                  <circle cx={x + dx} cy={cy} r="3" fill="#9E1B32" />
                </g>
              );
            })}
            {/* Hanging bell tassel at center of each arch */}
            <line
              x1={x + 75}
              y1={28}
              x2={x + 75}
              y2={54}
              stroke="#FFE074"
              strokeWidth="2"
            />
            <circle cx={x + 75} cy={58} r="5.5" fill="#FFD700" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SpinningMandala({ className = "" }: { className?: string }) {
  const { simpleMode } = useWedding();
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className={`pointer-events-none ${simpleMode ? "" : "animate-spin-slow"} ${className}`}
    >
      <circle
        cx="120"
        cy="120"
        r="112"
        fill="none"
        stroke="#FFE074"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle cx="120" cy="120" r="88" fill="none" stroke="#FF8C1A" strokeWidth="1.2" />
      <circle cx="120" cy="120" r="62" fill="none" stroke="#FFE074" strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, idx) => {
        const angle = idx * 30;
        return (
          <g key={idx} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 14 C128 38 128 54 120 72 C112 54 112 38 120 14Z"
              fill="#FFD700"
              fillOpacity="0.28"
            />
            <circle cx="120" cy="16" r="3.5" fill="#FF8C1A" />
          </g>
        );
      })}
    </svg>
  );
}

export function RoyalKalash({ className = "" }: { className?: string }) {
  return (
    <svg
      width="42"
      height="48"
      viewBox="0 0 42 48"
      aria-hidden="true"
      className={className}
    >
      {/* Mango leaves */}
      <path d="M21 16 C12 8 6 10 8 18 Z" fill="#1B7A56" />
      <path d="M21 16 C30 8 36 10 34 18 Z" fill="#1B7A56" />
      <path d="M21 14 C17 4 25 4 21 14 Z" fill="#279B6E" />
      {/* Sacred Coconut */}
      <circle cx="21" cy="14" r="6.5" fill="#B85D19" stroke="#FFE074" strokeWidth="1.2" />
      {/* Brass Kalash Pot */}
      <path
        d="M13 20 H29 L33 32 C33 39 28 43 21 43 C14 43 9 39 9 32 Z"
        fill="#FFD700"
        stroke="#9E1B32"
        strokeWidth="1.5"
      />
      {/* Swastika / sacred dot */}
      <circle cx="21" cy="31" r="3.2" fill="#9E1B32" />
    </svg>
  );
}

export function FloatingPetals() {
  const { simpleMode } = useWedding();
  if (simpleMode) return null;

  const petals = [
    { left: "8%", delay: "0s", color: "#FF8C1A" },
    { left: "22%", delay: "2.2s", color: "#FFD700" },
    { left: "38%", delay: "4.5s", color: "#FF5C8A" },
    { left: "56%", delay: "1.4s", color: "#FF8C1A" },
    { left: "74%", delay: "3.6s", color: "#FFD700" },
    { left: "88%", delay: "5.8s", color: "#FF5C8A" },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="animate-petal-fall absolute -top-6 h-3.5 w-3.5 rounded-tl-full rounded-br-full opacity-0 shadow-sm"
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
