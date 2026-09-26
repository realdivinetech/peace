"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Pagination } from "swiper/modules";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { MemoryPhoto } from "@/content/types";

import "swiper/css";
import "swiper/css/pagination";

interface GalleryLightboxProps {
  photos: MemoryPhoto[];
  startIndex: number;
  onClose: () => void;
}

export default function GalleryLightbox({
  photos,
  startIndex,
  onClose,
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(startIndex);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  const current = photos[activeIndex];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Photo gallery"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
        onClick={onClose}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-cream backdrop-blur border border-white/10 transition"
        >
          <X size={22} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous photo"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-cream backdrop-blur border border-white/10 transition"
        >
          <ChevronLeft size={26} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next photo"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-cream backdrop-blur border border-white/10 transition"
        >
          <ChevronRight size={26} strokeWidth={2} />
        </button>

        <div
          className="relative w-full max-w-6xl max-h-[92vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex-1 flex items-center justify-center min-h-0">
            <div className="sm:hidden w-full">
              <Swiper
                modules={[Keyboard, Pagination]}
                initialSlide={startIndex}
                onSlideChange={(s) => setActiveIndex(s.activeIndex)}
                keyboard
                pagination={{ clickable: true }}
                loop
                className="!pb-10"
              >
                {photos.map((p) => (
                  <SwiperSlide key={p.id}>
                    <div className="flex items-center justify-center h-[70vh]">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        width={p.width}
                        height={p.height}
                        sizes="100vw"
                        className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="hidden sm:flex items-center justify-center max-h-[78vh]"
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                priority
                className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>

          <div className="mt-5 text-center">
            <div className="text-xs sm:text-sm text-cream/60 font-medium tracking-widest mb-2">
              {activeIndex + 1} / {photos.length}
            </div>
            {current.caption && (
              <motion.p
                key={current.id + "-cap"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="font-serif text-cream text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
              >
                {current.caption}
              </motion.p>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
