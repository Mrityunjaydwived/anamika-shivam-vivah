"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedDiya, MarigoldGarlandHang, RangoliCorner } from "./WeddingDecorations";
import { FloatingFlowerPetals } from "./FloatingFlowerPetals";
import { withBasePath } from "@/lib/assets";

export function BrideGroomScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [dulhaSrc, setDulhaSrc] = useState(withBasePath("/images/dulha.webp"));
  const [dulhanSrc, setDulhanSrc] = useState(withBasePath("/images/dulhan.webp"));

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const ry = px * 11;
    const rx = -py * 8;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2
        )}deg)`;
      }
    });
  };

  const resetTilt = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (stageRef.current) {
      stageRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <motion.div
      initial={{ y: 16, scale: 0.97 }}
      animate={{ y: 0, scale: 1 }}
      transition={{ duration: 0.7 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ perspective: "1200px" }}
      className="mx-auto max-w-3xl w-full select-none"
    >
      <div
        ref={stageRef}
        className="relative rounded-[32px] border-2 border-[#FFE27A] bg-gradient-to-b from-[#6B0B1E] via-[#9E1B32] to-[#741023] p-3 sm:p-5 shadow-[0_24px_60px_-14px_rgba(90,8,22,0.75)] transition-transform duration-200 ease-out will-change-transform overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Golden Light Aura Behind Couple */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,226,122,0.45)_0%,rgba(255,140,26,0.18)_42%,transparent_72%)]"
        />

        {/* Scoped Floating Petals Around Couple */}
        <FloatingFlowerPetals scoped />

        {/* Hanging Marigold Garlands Left & Right */}
        <MarigoldGarlandHang className="hidden sm:block absolute top-0 left-3 z-20 animate-sway-gentle" />
        <MarigoldGarlandHang className="hidden sm:block absolute top-0 right-3 z-20 animate-sway-gentle" />

        {/* Royal Floral Mandap Arch Inner Frame */}
        <div className="relative z-10 rounded-t-[140px] sm:rounded-t-[190px] rounded-b-2xl border-2 border-[#FFE27A]/80 bg-gradient-to-b from-[#FFF3D6]/15 to-[#3D0712]/55 p-2.5 sm:p-4 overflow-hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-3 items-end justify-center relative">
            {/* Groom (Dulha - Shivam) */}
            <div
              className="animate-couple-breathe relative overflow-hidden rounded-t-[100px] sm:rounded-t-[130px] rounded-b-xl border border-[#FFE27A]/60 shadow-lg"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="animate-couple-sway">
                <img
                  src={dulhaSrc}
                  alt="वर शिवम त्रिपाठी — शाही शेरवानी एवं साफा में"
                  onError={() => setDulhaSrc(withBasePath("/images/dulha-dulhan.jpg"))}
                  className="w-full h-auto aspect-[506/917] object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5B0E1D]/90 via-[#5B0E1D]/45 to-transparent py-2 text-center">
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#FFE27A]">
                  SHIVAM
                </span>
              </div>
            </div>

            {/* Bride (Dulhan - Anamika) */}
            <div
              className="animate-couple-breathe relative overflow-hidden rounded-t-[100px] sm:rounded-t-[130px] rounded-b-xl border border-[#FFE27A]/60 shadow-lg"
              style={{ animationDelay: "0.7s", transformStyle: "preserve-3d" }}
            >
              <div className="animate-couple-sway" style={{ animationDelay: "0.9s" }}>
                <img
                  src={dulhanSrc}
                  alt="वधू अनामिका शर्मा — लाल जरी लहंगे एवं पारंपरिक आभूषणों में"
                  onError={() => setDulhanSrc(withBasePath("/images/dulha-dulhan.jpg"))}
                  className="w-full h-auto aspect-[506/917] object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5B0E1D]/90 via-[#5B0E1D]/45 to-transparent py-2 text-center">
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#FFE27A]">
                  ANAMIKA
                </span>
              </div>
            </div>
          </div>

          {/* Corner Diyas & Rangoli */}
          <div className="mt-3 flex items-center justify-between px-2">
            <AnimatedDiya className="h-8 w-8 shrink-0" />
            <div className="rounded-full border border-[#FFE27A] bg-gradient-to-r from-[#871328] via-[#B41E3A] to-[#871328] px-5 sm:px-8 py-1.5 shadow-lg">
              <p className="font-[family-name:var(--font-rozha)] text-sm sm:text-lg tracking-[0.14em] text-[#FFE27A]">
                ANAMIKA <span className="text-[#FF8C1A]">&hearts;</span> SHIVAM
              </p>
            </div>
            <AnimatedDiya className="h-8 w-8 shrink-0" />
          </div>
        </div>

        {/* Subtle Corner Rangoli */}
        <RangoliCorner className="pointer-events-none absolute -bottom-5 -left-5 h-14 w-14 opacity-30" />
        <RangoliCorner className="pointer-events-none absolute -bottom-5 -right-5 h-14 w-14 opacity-30" />
      </div>
    </motion.div>
  );
}
