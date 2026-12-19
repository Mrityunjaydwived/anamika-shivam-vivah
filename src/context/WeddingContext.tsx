"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { weddingConfig } from "@/config/wedding.config";
import { royalAudio } from "@/lib/audio";

interface WeddingContextValue {
  simpleMode: boolean;
  mantraPlaying: boolean;
  startMantra: () => Promise<boolean>;
}

const WeddingContext = createContext<WeddingContextValue | null>(null);

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const [mantraPlaying, setMantraPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let interactionBound = false;
    const events: (keyof WindowEventMap)[] = ["pointerdown", "touchstart", "keydown", "click"];

    const tryStart = async () => {
      if (cancelled) return false;
      const ok = await royalAudio.startMantra(weddingConfig.assets.ganeshMantraAudioUrl);
      if (ok && !cancelled) {
        setMantraPlaying(true);
        removeListeners();
      }
      return ok;
    };

    const onFirstInteraction = () => {
      void tryStart();
    };

    const addListeners = () => {
      if (interactionBound) return;
      interactionBound = true;
      events.forEach((ev) => window.addEventListener(ev, onFirstInteraction, { capture: true }));
    };

    const removeListeners = () => {
      if (!interactionBound) return;
      interactionBound = false;
      events.forEach((ev) => window.removeEventListener(ev, onFirstInteraction, { capture: true }));
    };

    void tryStart().then((ok) => {
      if (!ok && !cancelled) {
        addListeners();
      }
    });

    return () => {
      cancelled = true;
      removeListeners();
      royalAudio.stopMantra();
    };
  }, []);

  const startMantra = async () => {
    const ok = await royalAudio.startMantra(weddingConfig.assets.ganeshMantraAudioUrl);
    if (ok) setMantraPlaying(true);
    return ok;
  };

  return (
    <WeddingContext.Provider
      value={{
        simpleMode: false,
        mantraPlaying,
        startMantra,
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
}

export function useWedding() {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error("useWedding must be used within WeddingProvider");
  }
  return ctx;
}
