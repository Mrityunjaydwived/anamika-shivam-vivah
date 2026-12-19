"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarPlus, MessageCircle, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding.config";
import { downloadMainWeddingIcs } from "@/lib/calendar";
import { royalAudio } from "@/lib/audio";
import { launchRoyalFireworks } from "@/components/effects/RoyalFireworks";
import { MarigoldToran, RoyalKalash, SpinningMandala } from "@/components/effects/RoyalArtifacts";
import { DiyaCountdown } from "@/components/home/DiyaCountdown";
import { Tilt3DCard } from "@/components/invitation/Tilt3DCard";
import { BrideGroomScene } from "./BrideGroomScene";

export function WeddingHero3D() {
  const { couple } = weddingConfig;

  return (
    <Tilt3DCard intensity={5}>
      <section className="royal-celebration-card rounded-[32px] overflow-hidden text-center text-[#FFFDF7] px-4 pb-10 pt-2 sm:px-10 sm:pb-12 relative">
        <MarigoldToran />

        {/* Rotating Golden Mandala Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-18"
        >
          <SpinningMandala className="w-[460px] h-[460px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-5 pt-2">
          {/* 1. Sanskrit Heading & Title */}
          <div className="flex items-center justify-center gap-3">
            <RoyalKalash className="hidden sm:block" />
            <div className="space-y-1">
              <p className="font-[family-name:var(--font-tiro)] text-sm sm:text-base text-[#FFE274]">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <p className="font-[family-name:var(--font-tiro)] text-[11px] sm:text-xs text-[#FFFDF7]/90">
                {couple.blessingQuoteHi}
              </p>
              <h1 className="font-[family-name:var(--font-rozha)] text-3xl sm:text-5xl royal-gold-shimmer pt-1">
                ॥ शुभ विवाह ॥
              </h1>
            </div>
            <RoyalKalash className="hidden sm:block" />
          </div>

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-1"
          >
            <p className="font-[family-name:var(--font-amita)] text-3xl sm:text-5xl font-bold text-[#FFE274]">
              अनामिका <span className="text-[#FF8C1A]">&hearts;</span> शिवम
            </p>
            <p className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#FFFDF7]/90">
              ANAMIKA &hearts; SHIVAM
            </p>
          </motion.div>

          {/* 2. Interactive 3D Dulha-Dulhan Showcase */}
          <BrideGroomScene />

          {/* 3. Wedding Date & Live Countdown */}
          <div className="space-y-2 pt-2">
            <p className="font-[family-name:var(--font-rozha)] text-xl sm:text-3xl text-[#FFE274]">
              29 जनवरी 2027
            </p>
            <p className="font-[family-name:var(--font-tiro)] text-sm sm:text-lg font-semibold text-[#FFFDF7]">
              25 जनवरी तिलक &bull; 29 जनवरी जनेऊ संस्कार एवं शुभ विवाह
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#FFE274]">
              अक्षत मैरिज गार्डन एवं शर्मा सदन (वार्ड नं. 1), त्योंथर, रीवा (म.प्र.)
            </p>
          </div>

          <DiyaCountdown targetIso={couple.weddingDateISO} />

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                royalAudio.playUiSound("bell");
                downloadMainWeddingIcs();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE274] to-[#FF9E1B] px-6 py-3 text-sm sm:text-base font-bold text-[#741023] shadow-lg hover:scale-105 transition-transform"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              कैलेंडर में जोड़ें
            </button>
            <button
              type="button"
              onClick={() => {
                royalAudio.playUiSound("petal");
                launchRoyalFireworks(6);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F8B6D] border border-[#FFE274]/70 px-6 py-3 text-sm sm:text-base font-bold text-[#FFFDF7] shadow-lg hover:brightness-110"
            >
              <Sparkles className="h-4 w-4 text-[#FFE274]" aria-hidden="true" />
              आतिशबाज़ी चलाएं
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `सादर आमंत्रण! अनामिका शर्मा संग शिवम त्रिपाठी — 25 जनवरी तिलक (अक्षत मैरिज गार्डन), 29 जनवरी प्रातः जनेऊ संस्कार (शर्मा सदन, वार्ड नं. 1, त्योंथर — आदर्श शर्मा, सिद्धार्थ शर्मा, मृत्युंजय शर्मा) एवं 29 जनवरी रात्रि शुभ विवाह (अक्षत मैरिज गार्डन, त्योंथर, रीवा म.प्र.)। संपर्क (शर्मा परिवार): 9340320550, 9993972546`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFE274] bg-[#741023]/65 px-5 py-3 text-sm sm:text-base font-semibold text-[#FFFDF7] hover:bg-[#741023]"
            >
              <MessageCircle className="h-4 w-4 text-[#FFE274]" aria-hidden="true" />
              व्हाट्सएप साझा करें
            </a>
          </div>
        </div>
      </section>
    </Tilt3DCard>
  );
}
