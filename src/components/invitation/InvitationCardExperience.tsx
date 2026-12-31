"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  CalendarPlus,
  MapPin,
  Navigation,
  Phone,
  RotateCw,
  Users,
  Home,
} from "lucide-react";
import { weddingConfig, type EventItem } from "@/config/wedding.config";
import { buildEventIcs, downloadIcsFile } from "@/lib/calendar";
import { royalAudio } from "@/lib/audio";
import { launchRoyalFireworks } from "@/components/effects/RoyalFireworks";
import { WeddingHero3D } from "@/components/wedding/WeddingHero3D";
import { WeddingDecorations } from "@/components/wedding/WeddingDecorations";
import { JaneuSanskarSection } from "@/components/wedding/JaneuSanskarSection";
import { FloatingFlowerPetals } from "@/components/wedding/FloatingFlowerPetals";
import { AnimatedDiya } from "@/components/wedding/WeddingDecorations";
import { withBasePath } from "@/lib/assets";
import { Tilt3DCard } from "./Tilt3DCard";
import { Royal3DStage } from "./Royal3DStage";
import { VenueMini3D } from "./VenueMini3D";

function Ceremony3DArtifact({ id }: { id: string }) {
  if (id === "janeu") {
    return (
      <div className="animate-float-3d flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A31631] via-[#D4AF37] to-[#FF8C1A] border-2 border-[#FFE27A] shadow-[0_12px_24px_rgba(163,22,49,0.4)]">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <circle cx="17" cy="17" r="10" stroke="#FFE27A" strokeWidth="2.2" strokeDasharray="3 2" />
          <ellipse cx="17" cy="17" rx="11" ry="6" transform="rotate(-35 17 17)" stroke="#FFFDF7" strokeWidth="2.2" />
          <circle cx="17" cy="17" r="3.5" fill="#FFE27A" />
        </svg>
      </div>
    );
  }
  return (
    <div className="animate-float-3d flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A31631] to-[#C92142] border-2 border-[#FFE27A] shadow-[0_12px_24px_rgba(163,22,49,0.45)]">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <circle cx="13" cy="17" r="6.5" stroke="#FFE27A" strokeWidth="2.4" />
        <circle cx="21" cy="17" r="6.5" stroke="#FF8C1A" strokeWidth="2.4" />
        <path d="M17 6 L19 10 L17 12 L15 10 Z" fill="#FFFDF7" />
      </svg>
    </div>
  );
}

function Ceremony3DFlipCard({ event, index }: { event: EventItem; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const hasHonorees = Boolean(event.honoreesHi && event.honoreesHi.length > 0);

  return (
    <motion.div
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <Tilt3DCard intensity={10} className="h-[435px]">
        <div
          onClick={() => {
            royalAudio.playUiSound("petal");
            setFlipped((p) => !p);
          }}
          className="relative h-full w-full cursor-pointer transition-transform duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 royal-ivory-glass rounded-3xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#FFD700]/25 to-[#FF8C1A]/15"
            />

            <div className="space-y-2 relative z-10">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-block rounded-full bg-gradient-to-r from-[#A31631] to-[#FF8C1A] px-3 py-1 text-[11px] font-bold text-[#FFFDF7] shadow-xs">
                  {event.dateLabelHi}
                </span>
                <Ceremony3DArtifact id={event.id} />
              </div>

              <h3 className="font-[family-name:var(--font-rozha)] text-2xl royal-crimson-shimmer leading-snug">
                {event.titleHi}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#741023]">{event.timeLabelHi}</p>
              <p className="inline-flex items-center gap-1 rounded-xl bg-[#A31631]/8 px-2.5 py-1 text-xs font-bold text-[#A31631]">
                <MapPin className="h-3.5 w-3.5 text-[#FF8C1A] shrink-0" aria-hidden="true" />
                {event.venueNameHi}
              </p>
              <p className="font-[family-name:var(--font-tiro)] text-xs sm:text-sm text-[#3D0A14]/90 leading-relaxed">
                {event.description}
              </p>

              {hasHonorees && event.honoreesHi && (
                <div className="pt-1">
                  <div className="rounded-2xl border border-[#D4AF37] bg-gradient-to-r from-[#FFF4D6] via-[#FFE8AD] to-[#FFF4D6] px-3 py-2 shadow-inner">
                    <p className="text-[11px] font-bold text-[#A31631] flex items-center gap-1 mb-1">
                      <Users className="h-3.5 w-3.5 text-[#FF8C1A]" aria-hidden="true" />
                      जनेऊ संस्कार (बटुक नाम):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {event.honoreesHi.map((person) => (
                        <span
                          key={person}
                          className="rounded-full bg-gradient-to-r from-[#A31631] to-[#C92142] px-2.5 py-0.5 text-xs font-bold text-[#FFE27A] shadow-xs"
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#D4AF37]/45 flex items-center justify-between gap-2 relative z-10">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A31631]">
                <RotateCw className="h-3.5 w-3.5 text-[#FF8C1A]" aria-hidden="true" />
                कार्ड पलटें
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  royalAudio.playUiSound("bell");
                  downloadIcsFile(`${event.id}.ics`, buildEventIcs(event));
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#A31631] px-3 py-1.5 text-xs font-bold text-[#FFE27A] hover:brightness-110"
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                कैलेंडर
              </button>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 rounded-3xl p-6 text-[#FFFDF7] flex flex-col justify-between border-2 border-[#FFE27A] shadow-2xl"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "linear-gradient(145deg, #8F112A 0%, #C41D3E 52%, #D97714 100%)",
            }}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#FFE27A]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  पावन संस्कार महत्व
                </span>
                <Ceremony3DArtifact id={event.id} />
              </div>
              <h3 className="font-[family-name:var(--font-rozha)] text-2xl text-[#FFE27A]">
                {event.titleHi}
              </h3>
              <p className="font-[family-name:var(--font-tiro)] text-xs sm:text-sm text-[#FFFDF7]/95 leading-relaxed">
                {event.ritualMeaning}
              </p>
              <p className="text-xs font-semibold text-[#FFE27A]">स्थान: {event.venueNameHi}</p>
              {hasHonorees && event.honoreesHi && (
                <p className="text-xs font-bold text-[#FFFDF7]">
                  संस्कारित नाम: {event.honoreesHi.join(" • ")}
                </p>
              )}
              <p className="text-xs text-[#FFE27A]/95">वेशभूषा: {event.dressCode}</p>
            </div>
            <span className="text-center text-xs font-bold text-[#FFE27A] underline underline-offset-4">
              वापस पलटने के लिए टैप करें
            </span>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}

function BrideGroomAnimationCard() {
  const [celebrate, setCelebrate] = useState(false);
  const [dulhaSrc, setDulhaSrc] = useState(withBasePath("/images/dulha.webp"));
  const [dulhanSrc, setDulhanSrc] = useState(withBasePath("/images/dulhan.webp"));

  const handleCelebrate = () => {
    royalAudio.playUiSound("petal");
    setCelebrate(true);
    launchRoyalFireworks(3);
    window.setTimeout(() => setCelebrate(false), 1800);
  };

  return (
    <motion.div
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <Tilt3DCard intensity={10} className="h-[435px]">
        <div
          onClick={handleCelebrate}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCelebrate();
            }
          }}
          aria-label="वर-वधू एनिमेशन — उत्सव के लिए टैप करें"
          className="relative h-full w-full cursor-pointer rounded-3xl border-2 border-[#FFE27A] bg-gradient-to-b from-[#6B0B1E] via-[#9E1B32] to-[#741023] p-5 flex flex-col justify-between overflow-hidden shadow-2xl select-none"
        >
          {/* Animated Golden Aura & Rotating Mandala Ring */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,226,122,0.5)_0%,rgba(255,140,26,0.16)_48%,transparent_76%)]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full border border-dashed border-[#FFE27A]/30"
          />

          <FloatingFlowerPetals scoped />

          {/* Header Badge */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FFE27A] to-[#FF9E1B] px-3 py-1 text-[11px] font-bold text-[#741023] shadow-xs">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              वर-वधू झलक
            </span>
            <span className="text-[11px] font-bold tracking-wider text-[#FFE27A]">
              29 जनवरी 2027
            </span>
          </div>

          {/* Animated Groom & Bride Stage */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5 items-end my-auto py-2">
            {/* Groom */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-1.2, 0.8, -1.2] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-t-[80px] rounded-b-xl border border-[#FFE27A]/70 shadow-lg bg-[#4A0815]/50"
            >
              <img
                src={dulhaSrc}
                alt="वर शिवम त्रिपाठी"
                onError={() => setDulhaSrc(withBasePath("/images/dulha-dulhan.jpg"))}
                className="w-full h-44 object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A0815]/95 via-[#4A0815]/50 to-transparent py-1.5 text-center">
                <span className="text-[11px] font-bold tracking-widest text-[#FFE27A]">
                  शिवम
                </span>
              </div>
            </motion.div>

            {/* Bride */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [1.2, -0.8, 1.2] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="relative overflow-hidden rounded-t-[80px] rounded-b-xl border border-[#FFE27A]/70 shadow-lg bg-[#4A0815]/50"
            >
              <img
                src={dulhanSrc}
                alt="वधू अनामिका शर्मा"
                onError={() => setDulhanSrc(withBasePath("/images/dulha-dulhan.jpg"))}
                className="w-full h-44 object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A0815]/95 via-[#4A0815]/50 to-transparent py-1.5 text-center">
                <span className="text-[11px] font-bold tracking-widest text-[#FFE27A]">
                  अनामिका
                </span>
              </div>
            </motion.div>

            {/* Center Animated Varmala Heart Crest */}
            <motion.div
              aria-hidden="true"
              animate={
                celebrate
                  ? { scale: [1, 1.45, 1.1, 1.35, 1], rotate: [0, -10, 10, 0] }
                  : { scale: [1, 1.14, 1] }
              }
              transition={{ duration: celebrate ? 0.9 : 2.2, repeat: celebrate ? 0 : Infinity }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFE27A] bg-gradient-to-br from-[#FF8C1A] to-[#A31631] text-[#FFFDF7] shadow-[0_0_20px_rgba(255,226,122,0.7)]"
            >
              <span className="text-lg leading-none">&hearts;</span>
            </motion.div>
          </div>

          {/* Footer Info & Interactive Prompt */}
          <div className="relative z-10 space-y-2 pt-2 border-t border-[#FFE27A]/35 text-center">
            <div className="flex items-center justify-center gap-2">
              <AnimatedDiya className="h-6 w-6 shrink-0" />
              <p className="font-[family-name:var(--font-rozha)] text-lg text-[#FFE27A]">
                अनामिका &hearts; शिवम
              </p>
              <AnimatedDiya className="h-6 w-6 shrink-0" />
            </div>
            <p className="font-[family-name:var(--font-tiro)] text-xs text-[#FFFDF7]/90">
              {celebrate ? "मंगल पुष्प वर्षा एवं शुभकामनाएं!" : "पुष्प वर्षा एवं आतिशबाज़ी के लिए टैप करें"}
            </p>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}

export function InvitationCardExperience() {
  const { couple, events, venues, travelRoutes, coordinators } = weddingConfig;
  const [activeMapId, setActiveMapId] = useState(venues[0].id);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const selectedVenue = venues.find((v) => v.id === activeMapId) || venues[0];

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    window.dispatchEvent(
      new CustomEvent("shahi:fireworks", { detail: { x: e.clientX, y: e.clientY } })
    );
  };

  return (
    <div onClick={handleBackgroundClick} className="relative min-h-screen overflow-x-hidden pb-16">
      {/* Lightweight GPU 3D Golden Rings Parallax Backdrop */}
      <Royal3DStage />

      {/* Sticky Navigation & Audio / Fireworks Header Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-2 px-4 py-2.5 bg-[#FFF9EB]/95 border-b border-[#D4AF37]/45 shadow-xs">
        <span className="font-[family-name:var(--font-amita)] text-base sm:text-lg font-bold royal-crimson-shimmer truncate">
          {couple.brideNameHi} &hearts; {couple.groomNameHi}
        </span>
        <nav aria-label="त्वरित अनुभाग" className="hidden md:flex items-center gap-4 text-xs font-bold text-[#A31631]">
          <a href="#hero-section" className="hover:underline underline-offset-4">
            शुभ विवाह
          </a>
          <a href="#janeu-section" className="hover:underline underline-offset-4">
            उपनयन संस्कार
          </a>
          <a href="#ceremonies-section" className="hover:underline underline-offset-4">
            कार्यक्रम
          </a>
          <a href="#venue-section" className="hover:underline underline-offset-4">
            स्थल एवं मानचित्र
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              royalAudio.playUiSound("petal");
              launchRoyalFireworks(5);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE27A] bg-gradient-to-r from-[#FF8C1A] to-[#FFB32C] px-3 py-1.5 text-xs font-bold text-[#3D0A14] shadow-sm hover:brightness-105 active:scale-95"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">आतिशबाज़ी</span>
          </button>
        </div>
      </header>

      <main className="relative z-20 isolate mx-auto max-w-5xl px-4 pt-6 sm:pt-8 space-y-10">
        {/* 1, 2, 3: Royal Animated Wedding Hero + 3D Dulha-Dulhan + Date & Countdown */}
        <div id="hero-section">
          <WeddingHero3D />
        </div>

        {/* 4: Traditional Hindu Wedding Decorative Elements */}
        <WeddingDecorations />

        {/* 5: Separate Janeu Sanskar Section Featuring All Three Individuals Together */}
        <div id="janeu-section">
          <JaneuSanskarSection />
        </div>

        {/* 6: Ceremony Flip Cards */}
        <section id="ceremonies-section" aria-labelledby="ceremonies-heading" className="space-y-5">
          <div className="text-center">
            <h2
              id="ceremonies-heading"
              className="font-[family-name:var(--font-rozha)] text-3xl sm:text-4xl royal-crimson-shimmer"
            >
              मांगलिक कार्यक्रम (कार्ड पर टैप करें)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BrideGroomAnimationCard />
            {events.map((ev, idx) => (
              <Ceremony3DFlipCard key={ev.id} event={ev} index={idx + 1} />
            ))}
          </div>
        </section>

        {/* Dual-Venue 3D Interactive Map & Sharma Parivar Contacts */}
        <section
          id="venue-section"
          className="royal-ivory-glass rounded-[32px] p-6 sm:p-8 space-y-6 text-center relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-4">
              <VenueMini3D />
              <div className="inline-flex items-center gap-2 rounded-full bg-[#A31631]/10 px-4 py-1 text-xs font-bold text-[#A31631]">
                <MapPin className="h-4 w-4 text-[#FF8C1A]" aria-hidden="true" />
                पावन समारोह स्थल एवं मानचित्र
              </div>

              <div className="space-y-2.5 text-left">
                {venues.map((v) => {
                  const isSelected = v.id === selectedVenue.id;
                  return (
                    <div
                      key={v.id}
                      onClick={() => setActiveMapId(v.id)}
                      className={`cursor-pointer rounded-2xl border p-3.5 transition-all ${
                        isSelected
                          ? "border-[#A31631] bg-gradient-to-r from-[#A31631] to-[#C92142] text-[#FFFDF7] shadow-md"
                          : "border-[#D4AF37] bg-white text-[#3D0A14] hover:bg-[#FFF9EB]"
                      }`}
                    >
                      <p className="font-[family-name:var(--font-rozha)] text-lg flex items-center gap-1.5">
                        {v.id === "sharma-sadan" ? (
                          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        {v.name}
                      </p>
                      <p
                        className={`text-xs ${
                          isSelected ? "text-[#FFE27A]" : "text-[#741023]"
                        } font-semibold`}
                      >
                        {v.occasionHi}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? "text-[#FFFDF7]/90" : "text-[#3D0A14]/80"
                        }`}
                      >
                        {v.address}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#FFF4D8] shadow-md">
                <iframe
                  title={`${selectedVenue.name} मानचित्र`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                    selectedVenue.lng - 0.02
                  }%2C${selectedVenue.lat - 0.015}%2C${selectedVenue.lng + 0.02}%2C${
                    selectedVenue.lat + 0.015
                  }&layer=mapnik&marker=${selectedVenue.lat}%2C${selectedVenue.lng}`}
                  className="h-60 sm:h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
              <p className="font-[family-name:var(--font-tiro)] text-xs sm:text-sm text-[#3D0A14]/85">
                {selectedVenue.parkingNotes}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <a
                  href={selectedVenue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A31631] to-[#C92142] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FFFDF7] shadow-md hover:brightness-110"
                >
                  <Navigation className="h-4 w-4 text-[#FFE274]" aria-hidden="true" />
                  {selectedVenue.name} — गूगल मैप्स खोलें
                </a>
              </div>
            </div>
          </div>

          {/* Travel Routes & Sharma Parivar Contacts */}
          <div className="pt-4 border-t border-[#D4AF37]/40 space-y-3">
            <div className="flex flex-wrap justify-center gap-2">
              {travelRoutes.map((tr) => (
                <span
                  key={tr.id}
                  className="rounded-full border border-[#D4AF37] bg-white px-3.5 py-1 text-xs font-semibold text-[#3D0A14]"
                >
                  {tr.fromHi}: {tr.distanceHi} ({tr.durationHi})
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-xs font-bold text-[#A31631]">संपर्क सूत्र (शर्मा परिवार):</span>
              {coordinators.map((c) => (
                <button
                  key={c.phone}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(c.phone);
                    setCopiedPhone(c.phone);
                    window.setTimeout(() => setCopiedPhone(null), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#A31631]/40 bg-white px-4 py-2 text-xs font-bold text-[#A31631] hover:bg-[#FFF9EB]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF8C1A]" aria-hidden="true" />
                  <span>
                    {c.nameHi}: {c.phone}
                    {copiedPhone === c.phone ? " (कॉपी हुआ)" : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <footer className="text-center font-[family-name:var(--font-tiro)] text-sm sm:text-base font-semibold text-[#741023]">
          आपके स्नेह एवं आशीर्वाद की प्रतीक्षा में — शर्मा परिवार (त्योंथर, रीवा, म.प्र.)
        </footer>
      </main>
    </div>
  );
}
