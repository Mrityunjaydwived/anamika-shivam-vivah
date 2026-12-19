"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarHeart, MapPin, Sparkles, Users } from "lucide-react";
import { JaneuGroupPortrait } from "./JaneuGroupPortrait";

const JANEU_NAMES = ["आदर्श शर्मा", "सिद्धार्थ शर्मा", "मृत्युंजय शर्मा"];

export function JaneuSanskarSection() {
  return (
    <section
      aria-labelledby="janeu-section-heading"
      className="royal-ivory-glass rounded-[32px] px-4 py-8 sm:px-10 sm:py-12 relative overflow-hidden space-y-6 text-center"
    >
      {/* Temple / Palace Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,215,0,0.22),transparent_65%)]"
      />

      <motion.div
        initial={{ y: 14 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 space-y-2 max-w-3xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A31631]/10 px-4 py-1 text-xs font-bold text-[#A31631]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF8C1A]" aria-hidden="true" />
          वैदिक सनातन परंपरा
        </span>
        <h2
          id="janeu-section-heading"
          className="font-[family-name:var(--font-rozha)] text-3xl sm:text-5xl royal-crimson-shimmer"
        >
          ॥ उपनयन संस्कार ॥
        </h2>
        <p className="font-[family-name:var(--font-tiro)] text-base sm:text-xl font-bold text-[#741023]">
          तीन पावन संस्कार, एक यादगार अवसर
        </p>
      </motion.div>

      {/* Combined 3-Person Real Group Photograph */}
      <div className="relative z-10">
        <JaneuGroupPortrait />
      </div>

      {/* Hindi Description & Honoree Badges */}
      <div className="relative z-10 max-w-2xl mx-auto space-y-4">
        <p className="font-[family-name:var(--font-tiro)] text-sm sm:text-base text-[#3D0A14]/90 leading-relaxed">
          “भारतीय संस्कृति, परंपरा और संस्कारों की पावन परंपरा को समर्पित यह शुभ अवसर हमारे परिवार के लिए विशेष स्मृतियों से जुड़ा है।”
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A31631]">
            <Users className="h-4 w-4 text-[#FF8C1A]" aria-hidden="true" />
            संस्कारित नाम:
          </span>
          {JANEU_NAMES.map((name) => (
            <span
              key={name}
              className="rounded-full bg-gradient-to-r from-[#A31631] to-[#C92142] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#FFE27A] shadow-sm"
            >
              {name}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold text-[#741023] pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-white px-4 py-1.5">
            <CalendarHeart className="h-4 w-4 text-[#FF8C1A]" aria-hidden="true" />
            शुक्रवार, 29 जनवरी 2027 &bull; प्रातः 9:30 बजे
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-white px-4 py-1.5">
            <MapPin className="h-4 w-4 text-[#FF8C1A]" aria-hidden="true" />
            शर्मा सदन, वार्ड नं. 1, त्योंथर, रीवा (म.प्र.)
          </span>
        </div>
      </div>
    </section>
  );
}
