"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toDevanagariDigits } from "@/lib/utils";
import { useWedding } from "@/context/WeddingContext";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getTimeLeft(targetIso: string): TimeParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: false };
}

export function DiyaCountdown({ targetIso }: { targetIso: string }) {
  const t = useTranslations("hero");
  const { simpleMode } = useWedding();
  const [time, setTime] = useState<TimeParts | null>(null);

  useEffect(() => {
    const initId = window.setTimeout(() => setTime(getTimeLeft(targetIso)), 0);
    const timer = window.setInterval(() => {
      setTime(getTimeLeft(targetIso));
    }, 1000);
    return () => {
      window.clearTimeout(initId);
      clearInterval(timer);
    };
  }, [targetIso]);

  if (time?.passed) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE074] bg-[#9E1B32] px-5 py-2 text-sm sm:text-base font-semibold text-[#FFE074]">
        शुभ विवाह मंगलमय संपन्न! आप सभी के स्नेह के लिए कोटिशः आभार।
      </div>
    );
  }

  const units = [
    { label: t("days"), value: time ? time.days : 0 },
    { label: t("hours"), value: time ? time.hours : 0 },
    { label: t("minutes"), value: time ? time.minutes : 0 },
    { label: t("seconds"), value: time ? time.seconds : 0 },
  ];

  return (
    <div className="space-y-3">
      <p className="text-xs sm:text-sm font-semibold text-[#FFE074] tracking-wide">
        {t("countdownTitle")}
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="relative flex flex-col items-center rounded-2xl border border-[#FFE074]/85 bg-white/15 px-2 py-3 sm:py-4 shadow-lg backdrop-blur-sm"
          >
            {/* Glowing Diya SVG */}
            <svg width="24" height="20" viewBox="0 0 24 20" className="mb-1" aria-hidden="true">
              <path
                d="M12 1C14 4.5 14.5 6.8 12 8.8C9.5 6.8 10 4.5 12 1Z"
                fill="#FFB32C"
                className={simpleMode ? "" : "animate-pulse"}
              />
              <path d="M5 12C5 16 8 18 12 18C16 18 19 16 19 12H5Z" fill="#FFE074" />
            </svg>
            <span className="font-[family-name:var(--font-noto-devanagari)] text-2xl sm:text-3xl font-bold text-[#FFFDF7] tabular-nums">
              {time ? toDevanagariDigits(String(u.value).padStart(2, "0")) : "00"}
            </span>
            <span className="mt-0.5 text-[11px] sm:text-xs font-semibold text-[#FFE074]">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
