"use client";

import React from "react";

export function AnimatedDiya({ className = "" }: { className?: string }) {
  return (
    <svg width="40" height="36" viewBox="0 0 40 36" aria-hidden="true" className={className}>
      <circle cx="20" cy="11" r="9" fill="#FFD700" opacity="0.25" />
      <path
        d="M20 3 C23.5 9 24.5 13 20 17 C15.5 13 16.5 9 20 3Z"
        fill="#FF8C1A"
        className="animate-diya-flame"
      />
      <path
        d="M20 7 C21.8 10.5 22 12.8 20 15 C18 12.8 18.2 10.5 20 7Z"
        fill="#FFE27A"
        className="animate-diya-flame"
      />
      <path
        d="M7 20 H33 C31.5 28 26.5 32 20 32 C13.5 32 8.5 28 7 20Z"
        fill="#D4AF37"
        stroke="#741023"
        strokeWidth="1.4"
      />
      <ellipse cx="20" cy="20" rx="13" ry="2.6" fill="#FFE27A" />
    </svg>
  );
}

export function RangoliCorner({ className = "" }: { className?: string }) {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" className={className}>
      <circle cx="36" cy="36" r="30" fill="none" stroke="#D4AF37" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx="36" cy="36" r="18" fill="none" stroke="#FF8C1A" strokeWidth="1.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 36 36)`}>
          <path d="M36 6 C39 14 39 20 36 26 C33 20 33 14 36 6Z" fill="#D4AF37" fillOpacity="0.65" />
          <circle cx="36" cy="11" r="2.2" fill="#A31631" />
        </g>
      ))}
      <circle cx="36" cy="36" r="5" fill="#FF8C1A" />
    </svg>
  );
}

export function MarigoldGarlandHang({ className = "" }: { className?: string }) {
  return (
    <svg width="26" height="120" viewBox="0 0 26 120" aria-hidden="true" className={className}>
      <line x1="13" y1="0" x2="13" y2="108" stroke="#1B7A56" strokeWidth="2" />
      {[12, 30, 48, 66, 84].map((y, idx) => (
        <g key={y}>
          <circle cx="13" cy={y} r="7.5" fill={idx % 2 === 0 ? "#FF8C1A" : "#FFD700"} />
          <circle cx="13" cy={y} r="2.8" fill="#A31631" />
        </g>
      ))}
      <polygon points="13,95 6,112 20,112" fill="#A31631" stroke="#FFE27A" strokeWidth="1.2" />
    </svg>
  );
}

export function WeddingDecorations() {
  return (
    <section
      aria-label="पारंपरिक हिंदू विवाह मंगल प्रतीक"
      className="royal-ivory-glass rounded-[28px] px-4 py-6 sm:px-8 relative overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-around gap-5 text-center">
        <div className="flex flex-col items-center gap-1.5">
          <AnimatedDiya />
          <span className="text-xs font-bold text-[#A31631]">मंगल दीप</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <RangoliCorner className="h-11 w-11 animate-spin-slow" />
          <span className="text-xs font-bold text-[#A31631]">शुभ रंगोली</span>
        </div>

        <div className="px-4 py-2 rounded-2xl border border-[#D4AF37] bg-gradient-to-r from-[#FFF8E7] to-[#FFEFC7]">
          <p className="font-[family-name:var(--font-tiro)] text-sm sm:text-base font-bold text-[#A31631]">
            ॥ मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः ॥
          </p>
          <p className="text-[11px] sm:text-xs text-[#741023] mt-0.5">
            तोरण, गेंदा माला, कलश एवं वैदिक मंत्रों की पावन परंपरा
          </p>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <svg width="38" height="40" viewBox="0 0 42 48" aria-hidden="true">
            <path d="M21 16 C12 8 6 10 8 18 Z" fill="#1B7A56" />
            <path d="M21 16 C30 8 36 10 34 18 Z" fill="#1B7A56" />
            <circle cx="21" cy="14" r="6" fill="#B85D19" stroke="#FFE074" strokeWidth="1.2" />
            <path
              d="M13 20 H29 L33 32 C33 39 28 43 21 43 C14 43 9 39 9 32 Z"
              fill="#FFD700"
              stroke="#A31631"
              strokeWidth="1.5"
            />
            <circle cx="21" cy="31" r="3" fill="#A31631" />
          </svg>
          <span className="text-xs font-bold text-[#A31631]">पूर्ण कलश</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <AnimatedDiya />
          <span className="text-xs font-bold text-[#A31631]">अखंड ज्योति</span>
        </div>
      </div>
    </section>
  );
}
