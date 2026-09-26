"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import GalleryLightbox from "@/components/GalleryLightbox";
import FloatingHearts from "@/components/FloatingHearts";
import { Heart, Sparkles } from "lucide-react";
import type { MemoryPhoto } from "@/content/types";

interface LightboxContextValue {
  openLightbox: (photos: MemoryPhoto[], startIndex: number) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    return {
      openLightbox: () => {},
      closeLightbox: () => {},
    };
  }
  return ctx;
}

interface PrivateStoryAppProps {
  children: ReactNode;
  intro: {
    title: string;
    welcomeTop: string;
    welcomeBottom: string;
    beginLabel: string;
    transitionLine: string;
    footerHint: string;
  };
}

export default function PrivateStoryApp({
  children,
  intro,
}: PrivateStoryAppProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [startedJourney, setStartedJourney] = useState(false);
  const [lightbox, setLightbox] = useState<{
    photos: MemoryPhoto[];
    startIndex: number;
  } | null>(null);

  const ctxValue: LightboxContextValue = {
    openLightbox: (photos: MemoryPhoto[], startIndex: number) => {
      setLightbox({ photos, startIndex });
    },
    closeLightbox: () => setLightbox(null),
  };

  const begin = () => {
    setStartedJourney(true);
    window.setTimeout(() => {
      setShowIntro(false);
      const firstChapter = document.querySelector<HTMLElement>("[data-chapter-first]");
      if (firstChapter) {
        firstChapter.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 900);
  };

  return (
    <LightboxContext.Provider value={ctxValue}>
      {showIntro && (
        <div
          className={
            "fixed inset-0 z-40 flex items-center justify-center transition-opacity duration-700 ease-out " +
            (startedJourney ? "opacity-0 pointer-events-none" : "opacity-100")
          }
          aria-hidden={startedJourney}
        >
          <div className="absolute inset-0 bg-night-gradient" />
          <FloatingHearts density={0.7} />
          <div className="relative z-10 max-w-xl px-8 text-center animate-fade-up">
            <div className="mx-auto mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full bg-purple-950/40 ring-1 ring-gold-soft/40 shadow-romantic">
              <Sparkles
                className="h-9 w-9 text-gold animate-sparkle"
                strokeWidth={1.4}
                aria-hidden
              />
            </div>

            <p className="mb-4 text-xs uppercase tracking-romantic text-lavender/90">
              {intro.title}
            </p>

            <h1 className="mb-4 font-serif text-5xl sm:text-6xl text-cream leading-[1.05] text-balance">
              <span className="block opacity-90 mb-3">{intro.welcomeTop}</span>
              <span className="block text-gradient-purple italic font-serif">
                {intro.welcomeBottom}
              </span>
            </h1>

            <div className="my-8 divider-ornament text-gold text-lg">
              <Heart className="h-4 w-4 fill-gold" aria-hidden />
            </div>

            <p className="text-lavender/80 font-serif italic text-lg sm:text-xl mb-10 text-balance leading-relaxed">
              {intro.transitionLine}
            </p>

            <button
              type="button"
              onClick={begin}
              className="btn-primary text-base"
              aria-label={intro.beginLabel}
            >
              <Heart className="h-4 w-4 fill-cream/80" aria-hidden />
              {intro.beginLabel}
            </button>

            <p className="mt-8 text-xs text-lavender/50 tracking-romantic uppercase">
              {intro.footerHint}
            </p>
          </div>
        </div>
      )}

      <div
        className={
          "transition-opacity duration-700 ease-out " +
          (showIntro && !startedJourney ? "opacity-0" : "opacity-100")
        }
      >
        {children}
      </div>

      {lightbox && (
        <GalleryLightbox
          photos={lightbox.photos}
          startIndex={lightbox.startIndex}
          onClose={ctxValue.closeLightbox}
        />
      )}
    </LightboxContext.Provider>
  );
}
