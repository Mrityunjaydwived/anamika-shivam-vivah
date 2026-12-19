"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FloatingFlowerPetals } from "./FloatingFlowerPetals";
import { AnimatedDiya, RangoliCorner } from "./WeddingDecorations";
import { withBasePath } from "@/lib/assets";

export function JaneuGroupPortrait() {
  const [src, setSrc] = useState(withBasePath("/images/janeu-sanskar-group.webp"));

  return (
    <motion.div
      initial={{ scale: 0.97, y: 12 }}
      whileInView={{ scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      className="relative mx-auto max-w-3xl rounded-[28px] border-2 border-[#D4AF37] bg-gradient-to-br from-[#8F112A] via-[#A31631] to-[#C67414] p-3 sm:p-5 shadow-[0_24px_55px_-16px_rgba(143,17,42,0.5)] overflow-hidden"
    >
      {/* Floating Flower Petals around Portrait */}
      <FloatingFlowerPetals scoped />

      {/* Decorative Golden Inner Frame */}
      <div className="relative z-10 rounded-2xl border-2 border-[#FFE27A]/85 bg-[#FFF9EB] p-2 sm:p-3 shadow-inner overflow-hidden">
        <div className="overflow-hidden rounded-xl bg-[#FFF4D6]">
          <img
            src={src}
            alt="पावन उपनयन संस्कार — आदर्श शर्मा, सिद्धार्थ शर्मा एवं मृत्युंजय शर्मा"
            onError={() => setSrc(withBasePath("/images/janeu-sanskar-group.jpg"))}
            className="w-full h-auto aspect-[1024/819] object-contain transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {/* Caption & Traditional Diyas */}
      <div className="relative z-10 mt-4 flex items-center justify-between px-2">
        <AnimatedDiya className="h-8 w-8 shrink-0" />
        <p className="font-[family-name:var(--font-rozha)] text-lg sm:text-2xl text-[#FFE27A] tracking-wide text-center">
          पावन उपनयन संस्कार
        </p>
        <AnimatedDiya className="h-8 w-8 shrink-0" />
      </div>

      <RangoliCorner className="pointer-events-none absolute -top-5 -left-5 h-14 w-14 opacity-25" />
      <RangoliCorner className="pointer-events-none absolute -top-5 -right-5 h-14 w-14 opacity-25" />
    </motion.div>
  );
}
