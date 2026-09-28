"use client";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PhotoSlideshow() {
  const { publicPhotos, slideshow } = publicContent;
  const reduce = useReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const inView = useInView(scopeRef, { amount: 0.35, once: true });

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;
    if (inView) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
  }, [inView]);

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <section
      id="photos"
      aria-labelledby="photos-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-gradient scroll-mt-20"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <motion.span {...reveal(0)} className="eyebrow inline-block">
            {slideshow.eyebrow}
          </motion.span>
          <motion.h2
            id="photos-heading"
            {...reveal(0.12)}
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {slideshow.title}
          </motion.h2>
        </div>

        <motion.div ref={scopeRef} {...reveal(0.25)} className="relative max-w-3xl mx-auto">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-purple-200/50 via-lavender-soft/30 to-gold-soft/30 blur-2xl opacity-60" />
          <div className="relative">
            <Swiper
              modules={[Autoplay, Pagination, Navigation, EffectFade]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                swiper.autoplay?.stop();
              }}
              loop={true}
              autoplay={{
                delay: 5200,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              navigation={true}
              grabCursor={true}
              effect="fade"
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 24,
                },
              }}
              className="!rounded-2xl"
            >
              {publicPhotos.map((photo) => (
                <SwiperSlide key={photo.id}>
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 768px) 768px, 92vw"
                      className="w-full h-full object-cover rounded-2xl shadow-romantic"
                    />
                    {photo.caption && (
                      <div className="absolute inset-x-4 bottom-4 rounded-xl bg-black/45 backdrop-blur px-4 py-2 text-cream italic font-serif text-sm md:text-base">
                        {photo.caption}
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
